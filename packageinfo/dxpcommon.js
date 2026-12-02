// Shared loader for dxpmodules.json, dxppackages.json, and dxpschemas.json.
//
// Each file has the following shape, where every row stores its version
// history as a flat list of [versionIndex, value] pairs, recorded only at the
// points where the value changes:
//
// {
//   "prefix": "version_",
//   "versions": ["7000-ga1", "7001-ga2", ...],
//   "rows": [{"group": "antlr", "name": "antlr", ..., "runs": [0, "2.7.7", 3, "3.0.1", ...]}]
// }
//
// Rather than expanding every version for every row (which is what made the
// old files so large in memory), the pages call selectVersions with the
// versions they are about to display, and only those versions are expanded
// into row[prefix + versionId] properties.

function getDxpDataURL(fileName) {
	return ((document.location.hostname == 'localhost') ? '' : 'https://s3-us-west-2.amazonaws.com/mdang.grow/') + fileName;
}

function getRunValue(runs, versionIndex) {
	var value = '0.0.0';

	var low = 0;
	var high = (runs.length / 2) - 1;

	while (low <= high) {
		var mid = (low + high) >> 1;

		if (runs[mid * 2] <= versionIndex) {
			value = runs[mid * 2 + 1];
			low = mid + 1;
		}
		else {
			high = mid - 1;
		}
	}

	return value;
}

function loadVersionRuns(fileName, callback) {
	fetch(getDxpDataURL(fileName)).then(function(response) {
		if (!response.ok) {
			throw new Error('Unable to load ' + fileName + ': ' + response.status);
		}

		return response.json();
	}).then(function(data) {
		var versionIndices = {};

		data.versions.forEach(function(versionId, i) {
			versionIndices[versionId] = i;
		});

		callback({
			prefix: data.prefix,
			rows: data.rows,
			selectedVersionIds: [],
			versionIds: data.versions.slice().sort(compareFixPackIds),
			versionIndices: versionIndices
		});
	});
}

function selectVersions(versionData, versionIds) {
	var prefix = versionData.prefix;
	var rows = versionData.rows;

	var staleVersionIds = versionData.selectedVersionIds.filter(function(versionId) {
		return versionIds.indexOf(versionId) == -1;
	});

	var newVersionIds = versionIds.filter(function(versionId, i) {
		return (versionData.selectedVersionIds.indexOf(versionId) == -1) && (versionIds.indexOf(versionId) == i);
	});

	staleVersionIds.forEach(function(versionId) {
		var key = prefix + versionId;

		for (var i = 0; i < rows.length; i++) {
			delete rows[i][key];
		}
	});

	newVersionIds.forEach(function(versionId) {
		var key = prefix + versionId;
		var versionIndex = versionData.versionIndices[versionId];

		for (var i = 0; i < rows.length; i++) {
			rows[i][key] = (versionIndex === undefined) ? '0.0.0' : getRunValue(rows[i].runs, versionIndex);
		}
	});

	versionData.selectedVersionIds = versionIds.filter(function(versionId, i) {
		return versionIds.indexOf(versionId) == i;
	});
}
