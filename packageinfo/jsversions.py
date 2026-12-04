#!/usr/bin/env python

"""
Adds the JavaScript library versions bundled with one Liferay release to a
JSON file, reading them from the git repository in the current folder.

Usage: python jsversions.py dxpjslibrary.json TAG

The repository only needs the tag's commit and folder listings, as in the
shallow clone that packageinfojson creates: each file that is read is
downloaded on its own. Other releases already in the file are kept.
"""

from __future__ import print_function

import json
import os
import re
import subprocess
import sys

# Tag families: each pattern turns a tag into (family, number, release id)

RELEASE_PATTERNS = [
	(re.compile(r'^7\.([0-4])\.([0-9])-ga([0-9])$'),
		lambda m: ('ce-%s' % m.group(1), int(m.group(3)), '7%s0%s-ga%s' % m.groups())),
	(re.compile(r'^fix-pack-base-(7[0-9]1[03])$'),
		lambda m: ('base-%s' % m.group(1), 0, '%s-base' % m.group(1))),
	(re.compile(r'^fix-pack-de-([0-9]+)-7010$'),
		lambda m: ('de-7010', int(m.group(1)), '7010-de-%02d' % int(m.group(1)))),
	(re.compile(r'^fix-pack-dxp-([0-9]+)-(7[1-3]10)$'),
		lambda m: ('dxp-%s' % m.group(2), int(m.group(1)), '%s-dxp-%02d' % (m.group(2), int(m.group(1))))),
	(re.compile(r'^7\.4\.13-u([0-9]+)$'),
		lambda m: ('u-7413', int(m.group(1)), '7413-dxp-%02d' % int(m.group(1)))),
	(re.compile(r'^([0-9]{4}\.q[1-4]\.[0-9]+)$'),
		lambda m: ('q-7413', 0, '7413-%s' % m.group(1))),
]

def get_release(tag):
	for pattern, release in RELEASE_PATTERNS:
		m = pattern.match(tag)

		if m:
			return release(m)

	return None, None, None

# Ways to read a library version from a file in a release

def gradle(folder, variable):
	def read(get_file):
		content = get_file('%s/build.gradle' % folder)

		if content is None:
			return None

		lines = [line for line in content.splitlines() if ('String ' + variable) in line]
		return join_values([line.split('"')[1] if '"' in line else line for line in lines])

	return read

def npm(file_name, dependency, field=None):
	def read(get_file):
		content = get_file(file_name)

		if content is None:
			return None

		value = json.loads(content).get('dependencies', {}).get(dependency)

		if value is not None and field is not None:
			value = value.get(field)

		return value

	return read

def package(folder, dependency):
	return npm('%s/package.json' % folder, dependency)

def packagelock(folder, dependency):
	return npm('%s/package-lock.json' % folder, dependency, 'version')

def shrinkwrap(folder, dependency):
	return npm('%s/npm-shrinkwrap.json' % folder, dependency, 'version')

def yarnlock(name):
	url_pattern = re.compile(r'https://[^/]*/%s/' % re.escape(name))
	tgz_pattern = re.compile(r'/%s-[0-9]*\.[0-9]*\.[^\.]*\.tgz' % re.escape(name))
	version_pattern = re.compile(r'[0-9]*\.[0-9]*\.[^\.]*')

	def read(get_file):
		content = get_file('modules/yarn.lock')

		if content is None:
			return None

		versions = []

		for line in content.splitlines():
			if 'resolved' not in line or not url_pattern.search(line):
				continue

			for tgz in tgz_pattern.findall(line):
				versions.extend(version_pattern.findall(tgz))

		return join_values(versions)

	return read

def join_values(values):
	# The shell script echoed these unquoted, so several matches were joined
	# with a space

	values = ' '.join(values).split()
	return ' '.join(values) if len(values) > 0 else None

# Each library lists (tag family, first number, last number, reader), where a
# last number of None means there is no upper bound

ALLOY_UI_70 = 'modules/apps/foundation/frontend-js/frontend-js-web'
ALLOY_UI_70_LATER = 'modules/apps/foundation/frontend-js/frontend-js-aui-web'
ALLOY_UI = 'modules/apps/frontend-js/frontend-js-aui-web'
ALLOY_EDITOR_70 = 'modules/apps/foundation/frontend-editor/frontend-editor-alloyeditor-web'
ALLOY_EDITOR = 'modules/apps/frontend-editor/frontend-editor-alloyeditor-web'
CLAY = 'modules/apps/frontend-taglib/frontend-taglib-clay'
REACT = 'modules/apps/frontend-js/frontend-js-react-web'

LIBRARIES = [
	{
		'name': 'alloy-ui',
		'github': 'https://github.com/liferay/alloy-ui',
		'tag': '${1}',
		'releases': [
			('base-7010', 0, 0, gradle(ALLOY_UI_70, 'alloyUIVersion')),
			('ce-0', 1, 4, gradle(ALLOY_UI_70, 'alloyUIVersion')),
			('ce-0', 5, None, gradle(ALLOY_UI_70_LATER, 'alloyUIVersion')),
			('de-7010', 1, 27, gradle(ALLOY_UI_70, 'alloyUIVersion')),
			('de-7010', 28, None, gradle(ALLOY_UI_70_LATER, 'alloyUIVersion')),
			('ce-1', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('base-7110', 0, 0, gradle(ALLOY_UI, 'alloyUIVersion')),
			('dxp-7110', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('ce-2', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('base-7210', 0, 0, gradle(ALLOY_UI, 'alloyUIVersion')),
			('dxp-7210', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('ce-3', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('base-7310', 0, 0, gradle(ALLOY_UI, 'alloyUIVersion')),
			('dxp-7310', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('ce-4', 1, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('base-7413', 0, 0, gradle(ALLOY_UI, 'alloyUIVersion')),
			('u-7413', 1, 10, gradle(ALLOY_UI, 'alloyUIVersion')),
			('u-7413', 15, 28, gradle(ALLOY_UI, 'alloyUIVersion')),
			('u-7413', 31, None, gradle(ALLOY_UI, 'alloyUIVersion')),
			('q-7413', 0, None, gradle(ALLOY_UI, 'alloyUIVersion')),
		]
	},
	{
		'name': 'alloyeditor',
		'github': 'https://github.com/liferay/alloy-editor',
		'tag': 'v${1}',
		'releases': [
			('ce-0', 1, 3, gradle(ALLOY_EDITOR_70, 'alloyEditorVersion')),
			('ce-0', 4, 6, shrinkwrap(ALLOY_EDITOR_70, 'alloyeditor')),
			('ce-0', 7, None, packagelock(ALLOY_EDITOR_70, 'alloyeditor')),
			('base-7010', 0, 0, gradle(ALLOY_EDITOR_70, 'alloyEditorVersion')),
			('de-7010', 1, 8, gradle(ALLOY_EDITOR_70, 'alloyEditorVersion')),
			('de-7010', 9, 45, shrinkwrap(ALLOY_EDITOR_70, 'alloyeditor')),
			('de-7010', 46, None, packagelock(ALLOY_EDITOR_70, 'alloyeditor')),
			('ce-1', 1, None, packagelock(ALLOY_EDITOR, 'alloyeditor')),
			('base-7110', 0, 0, packagelock(ALLOY_EDITOR, 'alloyeditor')),
			('dxp-7110', 1, 12, packagelock(ALLOY_EDITOR, 'alloyeditor')),
			('dxp-7110', 13, None, yarnlock('alloyeditor')),
			('ce-2', 1, None, yarnlock('alloyeditor')),
			('base-7210', 0, 0, yarnlock('alloyeditor')),
			('dxp-7210', 1, None, yarnlock('alloyeditor')),
			('ce-3', 1, None, yarnlock('alloyeditor')),
			('base-7310', 0, 0, yarnlock('alloyeditor')),
			('dxp-7310', 1, None, yarnlock('alloyeditor')),
			('ce-4', 1, None, yarnlock('alloyeditor')),
			('base-7413', 0, 0, yarnlock('alloyeditor')),
			('u-7413', 1, 10, yarnlock('alloyeditor')),
			('u-7413', 15, 28, yarnlock('alloyeditor')),
			('u-7413', 31, None, yarnlock('alloyeditor')),
			('q-7413', 0, None, yarnlock('alloyeditor')),
		]
	},
	{
		'name': 'lexicon-ux',
		'github': 'https://github.com/liferay/clay',
		'tag': 'v${1}',
		'releases': [
			('ce-0', 1, None, gradle(ALLOY_UI_70, 'lexiconVersion')),
			('base-7010', 0, 0, gradle(ALLOY_UI_70, 'lexiconVersion')),
			('de-7010', 1, None, gradle(ALLOY_UI_70, 'lexiconVersion')),
		]
	},
	{
		'name': 'clay-css',
		'github': 'https://github.com/liferay/clay',
		'tag': 'v${1}',
		'releases': [
			('ce-1', 1, None, packagelock(CLAY, 'clay-component')),
			('base-7110', 0, 0, packagelock(CLAY, 'clay-component')),
			('dxp-7110', 1, 12, packagelock(CLAY, 'clay-component')),
			('dxp-7110', 13, None, yarnlock('clay-css')),
			('ce-2', 1, None, yarnlock('clay-css')),
			('base-7210', 0, 0, yarnlock('clay-css')),
			('dxp-7210', 1, None, yarnlock('clay-css')),
			('ce-3', 1, None, yarnlock('clay-css')),
			('base-7310', 0, 0, yarnlock('clay-css')),
			('dxp-7310', 1, None, yarnlock('clay-css')),
			('ce-4', 1, None, yarnlock('clay-css')),
			('base-7413', 0, 0, yarnlock('clay-css')),
			('u-7413', 1, 10, yarnlock('clay-css')),
			('u-7413', 15, 28, yarnlock('clay-css')),
			('u-7413', 31, None, yarnlock('clay-css')),
			('q-7413', 0, None, yarnlock('clay-css')),
		]
	},
	{
		'name': 'react',
		'github': 'https://github.com/facebook/react',
		'tag': 'v${1}',
		'releases': [
			('dxp-7110', 16, None, package(REACT, 'react')),
			('ce-2', 2, None, package(REACT, 'react')),
			('dxp-7210', 1, None, package(REACT, 'react')),
			('ce-3', 1, None, package(REACT, 'react')),
			('base-7310', 0, 0, package(REACT, 'react')),
			('dxp-7310', 1, None, package(REACT, 'react')),
			('ce-4', 1, None, package(REACT, 'react')),
			('base-7413', 0, 0, package(REACT, 'react')),
			('u-7413', 1, 10, package(REACT, 'react')),
			('u-7413', 15, 28, package(REACT, 'react')),
			('u-7413', 31, None, package(REACT, 'react')),
			('q-7413', 0, None, package(REACT, 'react')),
		]
	},
]

def get_reader(library, family, number):
	for release_family, first, last, read in library['releases']:
		if release_family == family and first <= number and (last is None or number <= last):
			return read

	return None

def git(args, env=None):
	full_env = dict(os.environ)
	full_env.update(env or {})

	return subprocess.run(['git'] + args, stdout=subprocess.PIPE, stderr=subprocess.PIPE, env=full_env)

file_cache = {}

def get_file(tag, path):
	key = (tag, path)

	if key in file_cache:
		return file_cache[key]

	# Resolve the path from the folder listings without downloading anything,
	# so that a missing file is not looked for remotely

	result = git(['rev-parse', '-q', '--verify', '%s:%s' % (tag, path)], {'GIT_NO_LAZY_FETCH': '1'})

	if result.returncode != 0:
		content = None
	else:
		result = git(['cat-file', 'blob', result.stdout.decode('utf-8').strip()])

		if result.returncode != 0:
			raise Exception('Unable to read %s at %s: %s' % (path, tag, result.stderr.decode('utf-8').strip()))

		content = result.stdout.decode('utf-8')

	file_cache[key] = content
	return content

def main(file_name, tag):
	family, number, release_id = get_release(tag)

	if release_id is None:
		print('%s is not a release with JavaScript library versions' % tag, file=sys.stderr)
		return 0

	if git(['rev-parse', '-q', '--verify', 'refs/tags/%s^{commit}' % tag], {'GIT_NO_LAZY_FETCH': '1'}).returncode != 0:
		print('%s has not been fetched into %s' % (tag, os.getcwd()), file=sys.stderr)
		return 1

	library_list = []

	if os.path.isfile(file_name):
		with open(file_name, 'r') as f:
			library_list = json.load(f)

	library_by_name = {x['name']: x for x in library_list}

	for library in LIBRARIES:
		read = get_reader(library, family, number)

		if read is None:
			continue

		version = read(lambda path: get_file(tag, path))

		if version is None:
			print('No %s version found in %s' % (library['name'], tag), file=sys.stderr)
			continue

		print('%s %s: %s' % (library['name'], release_id, version), file=sys.stderr)

		if library['name'] not in library_by_name:
			entry = {'name': library['name'], 'github': library['github'], 'tag': library['tag']}
			library_by_name[library['name']] = entry
			library_list.append(entry)

		library_by_name[library['name']][release_id] = version

	with open(file_name, 'w') as f:
		json.dump(library_list, f, indent=2)
		f.write('\n')

	return 0

if __name__ == '__main__':
	if len(sys.argv) != 3:
		print('Usage: python %s dxpjslibrary.json TAG' % sys.argv[0], file=sys.stderr)
		sys.exit(1)

	sys.exit(main(sys.argv[1], sys.argv[2]))
