#!/usr/bin/env python

# Decides, for each artifact recorded in modules/.releng, whether any packageinfo
# file changed between the published artifact and the checked out tag, without
# fetching the artifact.git.id commit.
#
# Published jars contain the packageinfo files byte for byte, and a zip's
# central directory holds the CRC-32 of every entry, so it is enough to read the
# central directory (with HTTP range requests) and compare those checksums with
# the packageinfo files in the working tree. The version of each packageinfo
# file is read from the Export-Package header of the jar's manifest.
#
# Published artifacts never change, so what is read from each one is kept in a
# cache file and never fetched again:
#
#   { "<artifact.url>": { "<path>/packageinfo": { "crc": "...", "version": "..." } } }
#
# Usage: git ls-files modules/.releng | relengpackageinfo.py <cache file>
#
# Writes one line per artifact:
#
#   <releng path> <changed|unchanged|unknown> <artifact.git.id>
#
# unknown means the published artifact could not be read or compared, so the
# caller should fall back to comparing against artifact.git.id with git.

import json
import os
import re
import struct
import sys
import tempfile
import zlib

import requests

TAIL_SIZE = 65536
TIMEOUT = 30

session = requests.Session()
session.headers['User-Agent'] = 'packageinfo-metadata'

def read_properties(path):
	properties = {}

	with open(path, encoding='utf-8', errors='replace') as f:
		for line in f:
			line = line.strip()

			if not line or line[0] in '#!' or '=' not in line:
				continue

			key, value = line.split('=', 1)
			properties[key.strip()] = value.strip()

	return properties

def get_source_folder(releng_path):
	# modules/.releng/<path>/artifact.properties describes modules/<path>, whose
	# packageinfo files are in src/main/resources

	if releng_path.endswith('/artifact.properties'):
		folder = 'modules/' + releng_path[len('modules/.releng/'):-len('/artifact.properties')]
		return folder + '/src/main/resources'

	# modules/.releng/<name>.properties describes the root project <name>, whose
	# packageinfo files are in src

	name = releng_path[len('modules/.releng/'):-len('.properties')]

	if '/' not in name:
		return name + '/src'

	return None

def get_local_checksums(source_folder):
	checksums = {}

	if not os.path.isdir(source_folder):
		return checksums

	for root, dirs, files in os.walk(source_folder):
		if 'packageinfo' not in files:
			continue

		file_path = os.path.join(root, 'packageinfo')

		with open(file_path, 'rb') as f:
			crc = zlib.crc32(f.read()) & 0xffffffff

		checksums[os.path.relpath(file_path, source_folder).replace(os.sep, '/')] = '%08x' % crc

	return checksums

def http_range(url, start, end=None):
	if start < 0:
		range_header = 'bytes=%d' % start
	else:
		range_header = 'bytes=%d-%d' % (start, end)

	response = session.get(url, headers={'Range': range_header}, timeout=TIMEOUT)

	if response.status_code == 206:
		match = re.match(r'bytes (\d+)-(\d+)/(\d+)', response.headers.get('Content-Range', ''))

		if not match:
			raise ValueError('unexpected Content-Range %s' % response.headers.get('Content-Range'))

		offset, last, total = (int(x) for x in match.groups())

		if len(response.content) != last - offset + 1:
			raise ValueError('expected %d bytes but received %d' % (last - offset + 1, len(response.content)))

		return response.content, offset, total

	# A file smaller than a suffix range may be refused with 416, and a server
	# may ignore the range entirely, so read the whole file in both cases

	if response.status_code == 416:
		response = session.get(url, timeout=TIMEOUT)

	response.raise_for_status()

	return response.content, 0, len(response.content)

class Archive:
	def __init__(self, url):
		self.url = url
		self.data, self.data_offset, self.total = http_range(url, -TAIL_SIZE)

	def read(self, start, length):
		if self.data_offset <= start and start + length <= self.data_offset + len(self.data):
			return self.data[start - self.data_offset:start - self.data_offset + length]

		data, offset, _ = http_range(self.url, start, start + length - 1)

		return data[start - offset:start - offset + length]

	def entries(self):
		tail_start = max(0, self.total - TAIL_SIZE)
		tail = self.read(tail_start, self.total - tail_start)

		eocd = tail.rfind(b'PK\x05\x06')

		if eocd < 0 or eocd + 22 > len(tail):
			raise ValueError('no end of central directory record')

		cd_size, cd_offset = struct.unpack('<II', tail[eocd + 12:eocd + 20])

		if cd_offset == 0xffffffff or cd_size == 0xffffffff:
			raise ValueError('zip64 archives are not supported')

		cd = self.read(cd_offset, cd_size)
		pos = 0

		while pos + 46 <= len(cd) and cd[pos:pos + 4] == b'PK\x01\x02':
			(flags, method, crc, compressed_size, name_length, extra_length, comment_length,
				local_offset) = struct.unpack('<8xHH4xII4xHHH8xI', cd[pos:pos + 46])

			name_bytes = cd[pos + 46:pos + 46 + name_length]
			name = name_bytes.decode('utf-8' if flags & 0x800 else 'cp437')

			yield name, method, crc, compressed_size, local_offset

			pos += 46 + name_length + extra_length + comment_length

		if pos != len(cd):
			raise ValueError('malformed central directory')

	def extract(self, method, compressed_size, local_offset):
		header = self.read(local_offset, 30)

		if header[0:4] != b'PK\x03\x04':
			raise ValueError('no local file header at %d' % local_offset)

		name_length, extra_length = struct.unpack('<HH', header[26:30])
		data = self.read(local_offset + 30 + name_length + extra_length, compressed_size)

		if method == 0:
			return data

		if method == 8:
			return zlib.decompress(data, -15)

		raise ValueError('unsupported compression method %d' % method)

def get_export_versions(manifest):
	# Manifest lines longer than 72 bytes continue on lines that start with a
	# space

	text = manifest.decode('utf-8', errors='replace').replace('\r\n', '\n').replace('\n ', '')
	header = None

	for line in text.split('\n'):
		if line.startswith('Export-Package:'):
			header = line[len('Export-Package:'):]
			break

	versions = {}

	if header is None:
		return versions

	# Split on the commas that separate clauses, but not those inside quotes,
	# such as in uses:="a,b"

	for clause in re.findall(r'(?:[^,"]|"[^"]*")+', header):
		parts = clause.split(';')
		match = re.search(r';version="?([^";]*)"?', clause)

		for package_name in parts:
			package_name = package_name.strip()

			if not package_name or '=' in package_name:
				break

			versions[package_name] = match.group(1) if match else None

	return versions

def read_published_packageinfo(url):
	archive = Archive(url)

	packageinfo_entries = {}
	manifest_entry = None

	for name, method, crc, compressed_size, local_offset in archive.entries():
		if name == 'packageinfo' or name.endswith('/packageinfo'):
			packageinfo_entries[name] = '%08x' % crc
		elif name == 'META-INF/MANIFEST.MF':
			manifest_entry = (method, compressed_size, local_offset)

	versions = {}

	# Only read the manifest when there are versions to look up, since most
	# artifacts (such as -web modules) have no packageinfo files

	if packageinfo_entries and manifest_entry is not None:
		versions = get_export_versions(archive.extract(*manifest_entry))

	return {
		name: {
			'crc': crc,
			'version': versions.get(name.rsplit('/', 1)[0].replace('/', '.') if '/' in name else '')
		}
		for name, crc in packageinfo_entries.items()
	}

def compare(local, published):
	if not local and not published:
		return 'unchanged'

	# A published artifact without any packageinfo files says nothing about
	# whether they changed

	if not published:
		return 'unknown'

	for path, crc in local.items():
		if path not in published or published[path]['crc'] != crc:
			return 'changed'

	# packageinfo files that were published but are not in the source folder
	# were either deleted, or came from somewhere else (such as a conditional
	# package), so let git decide

	if any(path not in local for path in published):
		return 'unknown'

	return 'unchanged'

def load_cache(cache_path):
	try:
		with open(cache_path) as f:
			return json.load(f)
	except (OSError, ValueError):
		return {}

def save_cache(cache_path, cache):
	cache_folder = os.path.dirname(os.path.abspath(cache_path))
	os.makedirs(cache_folder, exist_ok=True)

	with tempfile.NamedTemporaryFile('w', dir=cache_folder, delete=False) as f:
		json.dump(cache, f, indent='\t', sort_keys=True)

	os.chmod(f.name, 0o644)
	os.replace(f.name, cache_path)

def main(cache_path):
	artifacts = []

	for line in sys.stdin:
		releng_path = line.strip()

		if not releng_path.endswith('.properties') or not os.path.isfile(releng_path):
			continue

		source_folder = get_source_folder(releng_path)

		if source_folder is None:
			continue

		properties = read_properties(releng_path)
		url = properties.get('artifact.url')
		git_id = properties.get('artifact.git.id', '')

		if not url:
			continue

		artifacts.append((releng_path, source_folder, url, git_id))

	cache = load_cache(cache_path)
	missing_urls = sorted(set(url for _, _, url, _ in artifacts if url not in cache))
	failed_urls = set()

	if missing_urls:
		print('Reading %d published artifacts that are not in %s' % (len(missing_urls), cache_path), file=sys.stderr)

		for i, url in enumerate(missing_urls):
			try:
				cache[url] = read_published_packageinfo(url)
			except (OSError, ValueError, zlib.error, struct.error, requests.RequestException) as e:
				print('Unable to read %s: %s' % (url, e), file=sys.stderr)
				failed_urls.add(url)

			# Save periodically, so that an interrupted run keeps its progress

			if i % 100 == 99:
				save_cache(cache_path, cache)

		save_cache(cache_path, cache)

	counts = {}

	for releng_path, source_folder, url, git_id in artifacts:
		if url in cache:
			status = compare(get_local_checksums(source_folder), cache[url])
		else:
			status = 'unknown'

		counts[status] = counts.get(status, 0) + 1

		print('%s %s %s' % (releng_path, status, git_id))

	print(
		'Published packageinfo comparison: %s' % ', '.join(
			'%d %s' % (count, status) for status, count in sorted(counts.items())),
		file=sys.stderr)

if __name__ == '__main__':
	main(sys.argv[1])
