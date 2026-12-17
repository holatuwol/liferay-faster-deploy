#!/bin/bash

SCRIPT_FOLDER=$(realpath "$(dirname "${BASH_SOURCE[0]}")")
source ${SCRIPT_FOLDER}/../bin/activate

cd "${SCRIPT_FOLDER}"

# If a .op_token file exists next to this script, load the 1Password service
# account settings from it (so that the script can run headless, such as from a
# cronjob, without relying on a shell profile). It is sourced as a shell file
# and every variable it sets is exported, so it should look like this:
#
# OP_SERVICE_ACCOUNT_TOKEN=ops_...
# OP_SERVICE_ACCOUNT_VAULT=<vault name or id>

if [ -f .op_token ]; then
	set -a
	source .op_token
	set +a
fi

if [ "" == "${AWS_PROFILE}" ]; then
	AWS_PROFILE='default'
fi

if [ "" == "${S3_BUCKET}" ]; then
	S3_BUCKET='mdang.grow'
fi

# Each releases.production/<name>.json.gz is uploaded as-is to
# releases/<name>.json (with Content-Encoding: gzip), and has a
# <name>.json.gz.sha256 (in sha256sum format) recording the hash of the file as
# of its last upload, so a file is only uploaded when it is new or its hash has
# changed. releases.py writes the files deterministically, so rewriting a file
# with the same content does not change its hash.

# Download any files on S3 that are missing locally (all of them on a fresh
# clone). Since the local names have a .gz suffix that the S3 names do not,
# s3 sync cannot match them up by itself, so it is only given the missing
# files to download.

mkdir -p releases.production

pushd releases.production > /dev/null

MISSING_FILES=$(comm -23 \
	<(aws s3 --profile ${AWS_PROFILE} ls s3://${S3_BUCKET}/releases/ | awk '{ print $4 }' | grep '\.json$' | sort) \
	<(ls | grep '\.json\.gz$' | sed 's/\.gz$//' | sort))

if [ "" != "${MISSING_FILES}" ]; then
	INCLUDES=()

	for file in ${MISSING_FILES}; do
		INCLUDES+=(--include "${file}")
	done

	aws s3 --profile ${AWS_PROFILE} sync s3://${S3_BUCKET}/releases/ . --exclude '*' "${INCLUDES[@]}"

	for file in ${MISSING_FILES}; do
		if [ -f ${file} ]; then
			mv ${file} ${file}.gz
			sha256sum ${file}.gz > ${file}.gz.sha256
		fi
	done
fi

popd > /dev/null

if [ "update" == "${1}" ]; then
	python releases.py

	pushd releases.production > /dev/null

	# Remove hashes of local files that no longer exist

	for file in *.json.gz.sha256; do
		if [ ! -f "${file%.sha256}" ]; then
			rm ${file}
		fi
	done

	# Upload files that are new or whose hash changed since their last upload

	for file in *.json.gz; do
		if [ -f ${file}.sha256 ] && sha256sum --status -c ${file}.sha256; then
			continue
		fi

		if aws s3 --profile ${AWS_PROFILE} cp ${file} "s3://${S3_BUCKET}/releases/${file%.gz}" --acl public-read --metadata-directive REPLACE --content-encoding gzip; then
			sha256sum ${file} > ${file}.sha256
		fi
	done

	popd > /dev/null

	gzip -c releases.production.json > releases.json.gz
	aws s3 cp --profile ${AWS_PROFILE} releases.json.gz "s3://${S3_BUCKET}/releases.json" --acl public-read --metadata-directive REPLACE --content-encoding gzip
	rm releases.json.gz

	gzip -c releases.production.names.json > releases.names.json.gz
	aws s3 cp --profile ${AWS_PROFILE} releases.names.json.gz "s3://${S3_BUCKET}/releases.names.json" --acl public-read --metadata-directive REPLACE --content-encoding gzip
	rm releases.names.json.gz

	JS_MODIFIED=$(date -r releases.js '+%s')
	sed -i '/<script src="releases.js/s@"releases.js.*"@"releases.js?t='${JS_MODIFIED}'"@g' releases.html

	for file in releases.html releases.js; do
	gzip -c ${file} > ${file}.gz
	aws s3 --profile ${AWS_PROFILE} cp ${file}.gz "s3://${S3_BUCKET}/${file}" --acl public-read --metadata-directive REPLACE --content-encoding gzip
	rm ${file}.gz
	done
fi