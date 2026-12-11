from collections import defaultdict
from datetime import datetime
import inspect
import orjson as json
from os import remove
from os.path import abspath, dirname, exists
import sys
import zoneinfo

sys.path.insert(0, dirname(dirname(abspath(inspect.getfile(inspect.currentframe())))))

from jira import await_get_request, get_issue_fields, get_issues, jira_base_url

issue_fields = ['key', 'issuelinks', 'versions', 'fixVersions', 'customfield_10563', 'customfield_10886', 'customfield_10786', 'customfield_10978', 'priority', 'labels', 'updated']

common_lsv_jql = ' and '.join([
    'project = LSV',
    '("Issue Classification" is empty or "Issue Classification" not in ("False Positive", "Ignored", "Not Exploitable"))',
    '(resolution is empty or resolution not in (Discarded, Duplicate, "Not a Bug", "Won\'t Fix"))',
])

def get_issues_by_key(file_name, issue_keys, target_date, target_tz):
    file_path = f'security_issue_export/{file_name}.json'

    if exists(file_path):
        with open(file_path, 'rt') as f:
            old_issues = json.loads(f.read())
    else:
        old_issues = {}

    upper_bound_jql = f'updated < "{target_date.astimezone(target_tz).strftime("%Y-%m-%d %H:%M")}"'

    updated = [x['updated'] for x in old_issues.values() if 'updated' in x]

    if len(updated) > 0:
        cached_jql = f'and updated > "{datetime.fromisoformat(max(updated)).astimezone(target_tz).strftime("%Y-%m-%d %H:%M")}" and {upper_bound_jql} order by key'
    else:
        cached_jql = f'and {upper_bound_jql} order by key'

    uncached_jql = f'and {upper_bound_jql} order by key'

    # Keys that are not yet cached must be fetched regardless of when they were
    # last updated, otherwise newly linked issues older than the cache watermark
    # would never be retrieved.

    unique_keys = sorted(set(issue_keys))
    cached_keys = [key for key in unique_keys if key in old_issues]
    uncached_keys = [key for key in unique_keys if key not in old_issues]

    issues = {} | old_issues

    for keys, common_jql in [(cached_keys, cached_jql), (uncached_keys, uncached_jql)]:
        for i in range(0, len(keys), 100):
            issue_keys_batch = keys[i:i+100]
            new_issues = { issue_key : issue_response['fields'] for issue_key, issue_response in get_issues(f'key in ({','.join(issue_keys_batch)}) {common_jql}', issue_fields, [], False).items() }
            issues = issues | new_issues

    with open(file_path, 'wb') as f:
        f.write(json.dumps(issues))

    return issues

def process_issue_links(issues, issue_link_keys):
    for issue in issues.values():
        for issue_link in issue['issuelinks']:
            if 'inwardIssue' in issue_link:
                issue_link_key = issue_link['inwardIssue']['key']
                project = issue_link_key[:issue_link_key.find('-')]
                issue_link_keys[project].append(issue_link_key)
            if 'outwardIssue' in issue_link:
                issue_link_key = issue_link['outwardIssue']['key']
                project = issue_link_key[:issue_link_key.find('-')]
                issue_link_keys[project].append(issue_link_key)

def export_jira_issues(target_date, target_tz):
    global common_lsv_jql

    common_jql = ' and '.join([
        'level is not empty',
        '(resolution is empty or resolution not in (Discarded, Duplicate, "Won\'t Fix"))',
        f'updated < "{target_date.astimezone(target_tz).strftime("%Y-%m-%d %H:%M")}"'])

    other_keys = {
        'LPS': ['LPS-117307', 'LPS-138398', 'LPS-140907', 'LPS-159040', 'LPS-175631', 'LPS-203552'],
        'LPSA': ['LPSA-38892', 'LPSA-56431'],
        'LPD': ['LPD-11235', 'LPD-22045', 'LPD-26723', 'LPD-55827'],
    }

    jqls = {
        'LPS': f'project = LPS and component = "Security Vulnerability" and {common_jql}',
        'LPSA': f'project = LPSA and component = "Security Vulnerability" and {common_jql}',
        'LPD': f'project = LPD and "Cross Cutting Properties" = "Security Vulnerability" and {common_jql}',
    }

    issue_link_keys = defaultdict(list)

    for file_name, jql in jqls.items():
        file_path = f'security_issue_export/{file_name}.json'

        jql_issues = { issue_key: issue_response['fields'] for issue_key, issue_response in get_issues(f'{jql} order by key', issue_fields, [], False).items() }

        missing_issues = {}

        if file_name in other_keys:
            missing_issues = { issue_key: issue_response['fields'] for issue_key, issue_response in get_issues(f'key in ({','.join(other_keys[file_name])}) order by key', issue_fields, [], False).items() }

        issues = jql_issues | missing_issues

        with open(file_path, 'wb') as f:
            f.write(json.dumps(issues))

        process_issue_links(issues, issue_link_keys)

    if exists('security_issue_export/COMMERCE.json'):
        with open(f'security_issue_export/COMMERCE.json', 'rt') as f:
            issues = json.loads(f.read())

        process_issue_links(issues, issue_link_keys)
    else:
        jql_issues = { issue_key: issue_response['fields'] for issue_key, issue_response in get_issues(f'{common_lsv_jql} order by key', issue_fields, [], False).items() }

        process_issue_links(jql_issues, issue_link_keys)

        issues = { issue_key: get_issue_fields(issue_key, issue_fields) for issue_key in issue_link_keys['COMMERCE'] }

        with open(f'security_issue_export/COMMERCE.json', 'wb') as f:
            f.write(json.dumps(issues))

    lpe_issues = get_issues_by_key('LPE', issue_link_keys['LPE'], target_date, target_tz)

    # An LPE can record its fix versions only on another LPE that it links to
    # (such as LPE-18161, whose backports are on LPE-18170 through a Fix link),
    # so also export the LPEs that the exported LPEs link to, one hop away, so
    # that security_issue_fix_versions.py can pool their fix versions

    lpe_link_keys = defaultdict(list)

    process_issue_links(lpe_issues, lpe_link_keys)

    linked_lpe_keys = [key for key in lpe_link_keys['LPE'] if key not in lpe_issues]

    if linked_lpe_keys:
        get_issues_by_key('LPE', issue_link_keys['LPE'] + linked_lpe_keys, target_date, target_tz)

    lsv_issues = get_issues_by_key('LSV', issue_link_keys['LSV'], target_date, target_tz)

    # An LSV can link to a dev ticket that the queries above miss, since it is
    # not tagged as a security vulnerability, so also export the dev tickets
    # that the LSVs link to, and the LPEs that those dev tickets link to, so
    # that security_issue_fix_versions.py can tell which of them have no LPE

    lsv_link_keys = defaultdict(list)

    process_issue_links(lsv_issues, lsv_link_keys)

    dev_link_keys = defaultdict(list)

    for project in ['LPS', 'LPSA', 'LPD', 'COMMERCE']:
        file_path = f'security_issue_export/{project}.json'

        with open(file_path, 'rt') as f:
            exported_keys = set(json.loads(f.read()).keys())

        missing_keys = [key for key in lsv_link_keys[project] if key not in exported_keys]

        if not missing_keys:
            continue

        dev_issues = get_issues_by_key(project, missing_keys, target_date, target_tz)

        process_issue_links({key: dev_issues[key] for key in missing_keys if key in dev_issues}, dev_link_keys)

    with open('security_issue_export/LPE.json', 'rt') as f:
        exported_lpe_keys = set(json.loads(f.read()).keys())

    missing_lpe_keys = [key for key in dev_link_keys['LPE'] if key not in exported_lpe_keys]

    if missing_lpe_keys:
        get_issues_by_key('LPE', missing_lpe_keys, target_date, target_tz)

def check_missing_lsvs(target_date, target_tz):
    global common_lsv_jql

    common_jql = f'{common_lsv_jql} and updated < "{target_date.astimezone(target_tz).strftime("%Y-%m-%d %H:%M")}"'

    with open('security_issue_export/LSV.json', 'rt') as f:
        linked_lsvs = json.loads(f.read())

    lsvs_with_cves = get_issues(f'{common_jql} and ("CVE IDs[Short text]" ~ "CVE-*")', issue_fields, [], False)

    missing_lsvs_with_cves = [x for x in lsvs_with_cves.keys() if x not in linked_lsvs]
    print(len(missing_lsvs_with_cves), 'issues:', missing_lsvs_with_cves)

    lsvs_without_cves = get_issues(f'{common_lsv_jql} and ("CVE IDs[Short text]" !~ "CVE-*" or "CVE IDs[Short text]" is empty) and (summary ~ "CVE-*" or description ~ "CVE-*" or comment ~ "CVE-*")')

    missing_lsvs_without_cves = [x for x in lsvs_without_cves.keys() if x not in linked_lsvs]
    print(len(missing_lsvs_without_cves), 'issues:', missing_lsvs_without_cves)

if __name__ == '__main__':
    r = await_get_request(f"{jira_base_url}/rest/api/3/myself", {})

    assert(r.status_code == 200)

    response_json = r.json()
    target_tz = zoneinfo.ZoneInfo(response_json['timeZone'])

    target_date = datetime.now()

    export_jira_issues(target_date, target_tz)
    check_missing_lsvs(target_date, target_tz)