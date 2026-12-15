// ==UserScript==
// @name           Patcher Read-Only Views Links
// @namespace      holatuwol
// @version        12.9
// @updateURL      https://raw.githubusercontent.com/holatuwol/liferay-faster-deploy/master/userscripts/patcher.user.js
// @downloadURL    https://raw.githubusercontent.com/holatuwol/liferay-faster-deploy/master/userscripts/patcher.user.js
// @match          https://patcher.liferay.com/group/guest/patching
// @match          https://patcher.liferay.com/group/guest/patching/-/osb_patcher*
// @match          https://patcher.liferay.com/group/guest/patching/-/osb_patcher/*
// @grant          unsafeWindow
// @grant          GM.xmlHttpRequest
// @connect        liferay.atlassian.net
// ==/UserScript==
/**
 * Compiled from TypeScript
 * https://github.com/holatuwol/liferay-patcher-userscript
 */ 
var styleElement = document.createElement('style');
styleElement.textContent = `
a.included-in-baseline,
a.included-in-baseline:hover {
  color: #ddd;
  text-decoration: line-through;
}

.nowrap {
  white-space: nowrap;
}

#_1_WAR_osbpatcherportlet_liferayVersion,
#_1_WAR_osbpatcherportlet_patcherProductVersionId,
#_1_WAR_osbpatcherportlet_patcherProjectVersionId {
  width: fit-content;
}

textarea[inputcssclass="osb-patcher-input-wide"],
textarea[maxlength="2000000"] {
  min-height: 10vh;
  min-width: 60vw;
  height: auto !important;
  field-sizing: content;
}

p[inputcssclass="osb-patcher-input-wide"] {
  display: inline-block;
  padding: 4px 6px;
  margin-right: 5px;
  width: 60em;
}

select#_1_WAR_osbpatcherportlet_statusFilter {
  width: auto;
}

.control-group.field-wrapper .table,
.control-group.input-select-wrapper .table,
.control-group.input-String-wrapper .table,
.control-group.input-text-wrapper .table {
  margin-bottom: 0.5em;
}

#security-fixes .show-details,
#ticket-suggestions .show-details {
  background-color: #fff;
  font-size: x-small;
  line-height: 0.5em;
  text-align: right;
}

.compact .verbose,
.verbose .compact {
  display: none !important;
}

th.branch-type,
th.branch-type a {
  font-weight: bold;
  width: 5em;
}

.control-group.field-wrapper,
.control-group.input-select-wrapper,
.control-group.input-String-wrapper,
.control-group.input-text-wrapper {
  display: flex;
  margin-bottom: 0.1em;
}

.control-group .control-group.field-wrapper,
.control-group .control-group.input-select-wrapper,
.control-group .control-group.input-String-wrapper,
.control-group .control-group.input-text-wrapper,
.popover .control-group.field-wrapper,
.popover .control-group.input-select-wrapper,
.popover .control-group.input-String-wrapper,
.popover .control-group.input-text-wrapper {
  display: block;
}

#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.field-wrapper,
#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.input-select-wrapper,
#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.input-String-wrapper,
#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.input-text-wrapper {
  display: block;
}

.patcher-form-row {
  display: grid !important;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: start;
  justify-items: start;
  margin-bottom: 12px !important;
  row-gap: 12px;
}

.patcher-form-row > * {
  grid-column: 2;
  margin: 0 !important;
}

.patcher-inline-fields {
  align-items: center;
  column-gap: 5px;
  display: inline-flex;
  flex-wrap: wrap;
}

.patcher-form-row > textarea {
  box-sizing: border-box;
}

.patcher-form-row > .patcher-form-label {
  grid-column: 1;
  grid-row: 1;
}

a[href*="https://grow.liferay.com/"] {
  padding-left: 0.5em;
}

a[href*="https://test-5-2.liferay.com/"] {
  padding-right: 0.5em;
}

a[href*="http://files.liferay.com/"],
a[href*="https://files.liferay.com/"] {
  font-size: x-large;
}

.control-group.field-wrapper .control-label,
.control-group.input-select-wrapper .control-label,
.control-group.input-String-wrapper .control-label,
.control-group.input-text-wrapper .control-label {
  font-weight: bold;
  min-width: 20em;
  width: 20em;
}

#security-fixes dl {
  margin-block-start: 0em;
  margin-block-end: 0em;
  margin-bottom: 0px;
}

/**
 * http://vrl.cs.brown.edu/color
 * 4 colors, lightness between 25 and 85, add alpha of 0.3
 */

tr.qa-analysis-needed.version-6210 td {
  background-color: rgba(79,140,157,0.3) !important;
}

tr.qa-analysis-needed.version-7010 td {
  background-color: rgba(75,214,253,0.3) !important;
}

tr.qa-analysis-needed.version-7110 td {
  background-color: rgba(101,52,102,0.3) !important;
}

tr.qa-analysis-needed.version-7210 td {
  background-color: rgba(131,236,102,0.3) !important;
}

tr.qa-analysis-unneeded {
  opacity: 0.3;
}

.shortened-content {
  margin: 0.5em !important;
}

.shortened-content .fix-item::before {
  content: ', ';
}

.shortened-content .fix-item a {
  white-space: nowrap;
}

/* Bulk Search Table Styles */
.bulk-search-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.bulk-search-table th,
.bulk-search-table td {
  padding: 8px;
  border: 1px solid #ddd;
}

.bulk-search-table thead tr {
  background-color: #f2f2f2;
  text-align: left;
}

.bulk-search-ticket {
  font-weight: bold;
}

.bulk-search-ticket-name {
  white-space: nowrap;
}

/* Badges matching lsv_checker.html, scoped so they don't collide with the
   portal's own Bootstrap label styles */
.bulk-search-table .label {
  border-radius: 0.25em;
  color: #fff;
  display: inline;
  font-size: 75%;
  font-weight: bold;
  padding: 0.2em 0.6em 0.3em;
  text-shadow: none;
  white-space: nowrap;
}

.bulk-search-table .label-danger { background-color: #d9534f; }
.bulk-search-table .label-default { background-color: #777; }
.bulk-search-table .label-success { background-color: #5cb85c; }
.bulk-search-table .label-warning { background-color: #f0ad4e; }
.bulk-search-table .label-conflict { background-color: #c0392b; }

.bulk-search-requested {
  white-space: nowrap;
}

.bulk-search-resolution {
  white-space: nowrap;
}

/* The selected version already includes the fix, so the bulk hotfix
   doesn't need it */
.bulk-search-row-unneeded td {
  background-color: #f7f7f7;
  color: #999;
  opacity: 0.6;
}

/* Patcher hit a conflict rebasing the fix onto the selected version */
.bulk-search-row-conflict td {
  background-color: #fcf0e4;
}

.bulk-search-row-unmatched td {
  background-color: #fdf2f2;
}

.bulk-search-hotfix-tokens {
  margin-top: 15px;
}

.bulk-search-hotfix-tokens-heading {
  font-weight: bold;
  margin-bottom: 3px;
}

.bulk-search-hotfix-tokens-list {
  font-family: monospace;
  overflow-wrap: anywhere;
}

.bulk-search-hotfix-tokens-none {
  color: #999;
  font-family: inherit;
  font-style: italic;
}

/* Available on Baselines: one line per release line, with a square for
   each patch level in it */
.bulk-search-line {
  align-items: baseline;
  display: flex;
  gap: 0.5em;
  margin: 0.15em 0;
}

.bulk-search-line-name {
  flex: 0 0 4.5em;
  font-family: monospace;
  white-space: nowrap;
}

/* The squares never shrink to make room for the summary, so they wrap at the
   same place (every 30 squares) and line up from row to row, no matter how
   long the badge and text after them are */
.bulk-search-squares {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 2px;
  max-width: calc(30 * 12px - 2px);
}

.bulk-search-line-summary {
  flex: 1 1 auto;
  min-width: 0;
}

.bulk-search-square {
  background-color: #e4e4e4;
  border: 1px solid #ccc;
  box-sizing: border-box;
  display: inline-block;
  height: 10px;
  width: 10px;
}

.bulk-search-square-hotfix {
  background-color: #337ab7;
  border-color: #2e6da4;
}

.bulk-search-square-released {
  background-color: #5cb85c;
  border-color: #4cae4c;
}

.bulk-search-square-affected {
  background-color: #d9534f;
  border-color: #d43f3a;
}

a.bulk-search-square:hover {
  opacity: 0.7;
}

.bulk-search-square-selected {
  outline: 2px solid #f0ad4e;
  outline-offset: 1px;
}

.bulk-search-line-summary .bulk-search-status-text {
  display: inline;
  margin-top: 0;
}

.bulk-search-legend {
  color: #555;
  display: flex;
  flex-wrap: wrap;
  font-size: smaller;
  gap: 0.4em 1.25em;
  margin-top: 15px;
}

.bulk-search-line-count {
  color: #777;
  font-size: smaller;
  white-space: nowrap;
}

/* Print view: the coverage squares (and their legend) don't print well, so
   leave them out, and keep the row and badge colors */
@media print {
  #_145_navAccountControls,
  .bulk-search-squares,
  .bulk-search-legend,
  .bulk-search-print {
    display: none !important;
  }

  /* Don't append the URL after each link (Bootstrap's print styles) */
  a[href]:after,
  abbr[title]:after {
    content: none !important;
  }

  /* When printing from the bulk search print link, only show the results:
     hide everything that isn't the results or one of its ancestors */
  body.bulk-search-printing .bulk-search-print-ancestor > :not(.bulk-search-print-ancestor):not(#bulk-search-results) {
    display: none !important;
  }

  body.bulk-search-printing .bulk-search-print-ancestor {
    border: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .bulk-search-table .label,
  .bulk-search-table tr td {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

/* Puts the fix versions or reason on its own line below the badge */
.bulk-search-status-text {
  display: block;
  margin-top: 0.3em;
  font-size: smaller;
}

/* Search panel of the lists (see enhanceSearchToggle) */
.patcher-search-panel,
.patcher-search-secondary {
  align-items: flex-end;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em 1.25em;
}

.patcher-search-panel {
  margin: 0.5em 0 1em;
}

.patcher-search-secondary {
  border-top: 1px solid #eee;
  flex-basis: 100%;
  padding-top: 0.5em;
}

.patcher-search-panel .control-group,
.patcher-search-panel .control-group.patcher-form-row {
  display: block !important;
  margin: 0 !important;
}

.patcher-search-panel .control-group .control-label {
  display: block;
  font-weight: bold;
  margin-bottom: 0.2em;
  min-width: 0 !important;
  width: auto !important;
}

.patcher-search-panel input,
.patcher-search-panel select {
  margin-bottom: 0 !important;
}

.patcher-search-actions {
  align-items: center;
  display: flex;
  gap: 1em;
}

.patcher-search-advanced-link {
  font-size: 14px;
  margin-left: 1em;
  vertical-align: middle;
  white-space: nowrap;
}
`;
document.head.appendChild(styleElement);
if (document.location.pathname.indexOf('/create') != -1) {
    var createStyleElement = document.createElement('style');
    createStyleElement.textContent = `
#_1_WAR_osbpatcherportlet_patcherProductVersionId:not([data-liferay-version=""]) option {
  display: none;
}

#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="6.x"] option[data-liferay-version="6.x"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.0"] option[data-liferay-version="7.0"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.1"] option[data-liferay-version="7.1"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.2"] option[data-liferay-version="7.2"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.3"] option[data-liferay-version="7.3"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.4"] option[data-liferay-version="7.4"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="Quarterly"] option[data-liferay-version="Quarterly"] {
  display: block;
}
`;
    document.head.appendChild(createStyleElement);
}
var AUI = unsafeWindow.AUI;
var Liferay = unsafeWindow.Liferay;
var portletId = '1_WAR_osbpatcherportlet';
var ns = '_' + portletId + '_';
/**
 * Standard implementation of debounce.
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(function () {
            func.apply(this, args);
        }, delay);
    };
}
/**
 * Utility function to wait for the given parent to have the given selector available.
 */
async function waitForElement(selector) {
    return new Promise(function (resolve) {
        var observerCallback = debounce(function () {
            const result = selector.indexOf(ns) != -1 ? document.querySelector(selector) : querySelector(selector);
            if (result) {
                observer.disconnect();
                resolve(result);
            }
        }, 500);
        const observer = new MutationObserver(observerCallback);
        observerCallback([], observer);
        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
    });
}
/**
 * Utility function to convert an object into a query string with namespaced
 * parameter names.
 */
function getQueryString(params) {
    return Object.keys(params).map(key => (key.indexOf('p_p_') == 0 ? key : (ns + key)) + '=' + params[key]).join('&');
}
/**
 * Leaves out the blank fields of a form that the browser submits with GET,
 * since their names alone can make the URL too long. This runs when the
 * browser collects the fields of the form for the submit (the formdata
 * event), so the fields of the form stay as they are, and it also covers
 * a submit by a script of the page (form.submit()). Fields with their
 * default value (hide old fix versions) are left out too, but not when the
 * checkbox is cleared, since then the value is false. A simple search with
 * a status becomes an advanced search, and an advanced search sends its
 * keywords as the build name or the fix name, since it finds nothing with
 * keywords. Forms submitted with POST are left alone, since their fields
 * are not in the URL.
 */
function removeEmptyGetFormFields() {
    document.addEventListener('formdata', function (event) {
        var form = event.target;
        // TypeScript 3.6 has no types for the formdata event.
        var formData = event.formData;
        if (!form || !formData || !isGetForm(form)) {
            return;
        }
        var entries = [];
        formData.forEach(function (value, name) {
            entries.push([name, value]);
        });
        // Parameters that have their default value can be left off as well.
        var defaultValues = {};
        defaultValues[ns + 'hideOldFixVersions'] = 'true';
        defaultValues[ns + 'hideOldFixVersionsCheckbox'] = 'true';
        var names = entries.map(function (entry) {
            return entry[0];
        }).filter(function (name, index, array) {
            return array.indexOf(name) == index;
        });
        names.forEach(function (name) {
            var values = entries.filter(function (entry) {
                return entry[0] == name;
            }).map(function (entry) {
                return entry[1];
            });
            var nonEmptyValues = values.filter(function (value) {
                return (typeof value != 'string') || ((value != '') && (value != defaultValues[name]));
            });
            if (nonEmptyValues.length == values.length) {
                return;
            }
            formData.delete(name);
            nonEmptyValues.forEach(function (value) {
                formData.append(name, value);
            });
        });
        // A simple search ignores the status filter, so a search with a status
        // becomes an advanced search.
        if (String(formData.get(ns + 'statusFilter') || '') && (formData.get(ns + 'advancedSearch') == 'false')) {
            formData.set(ns + 'advancedSearch', 'true');
        }
        // An advanced search finds nothing with keywords, so the keywords
        // become the name field of the search, if it is empty: the build name
        // for builds (for example the builds list of an account), and the fix
        // name for fixes.
        if ((formData.get(ns + 'advancedSearch') == 'true') && formData.has(ns + 'keywords')) {
            var keywords = String(formData.get(ns + 'keywords') || '').trim();
            var hasField = function (name) {
                return Array.from(form.elements).some(function (element) {
                    return element.name == ns + name;
                });
            };
            var nameField = ns + (hasField('patcherBuildName') ? 'patcherBuildName' :
                hasField('patcherFixName') ? 'patcherFixName' :
                    (document.location.pathname.indexOf('/accounts') != -1) ? 'patcherBuildName' : 'patcherFixName');
            formData.delete(ns + 'keywords');
            if (keywords && !String(formData.get(nameField) || '').trim()) {
                formData.set(nameField, keywords);
            }
        }
    }, true);
}
/**
 * Returns whether the given form submits with GET, the default method.
 */
function isGetForm(form) {
    return (form.getAttribute('method') || 'get').toLowerCase() == 'get';
}
/**
 * Sets the referrer policy of the page to no-referrer, so that the
 * requests that follow send no Referer header.
 */
function setNoReferrerPolicy() {
    var meta = document.querySelector('meta[name="referrer"]');
    if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'referrer';
        document.head.appendChild(meta);
    }
    meta.content = 'no-referrer';
}
/**
 * Makes the forms that submit with GET send no Referer header, since the
 * URL of the current page can be long enough that the request is too large
 * for the server. The forms get the noreferrer link type of the rel
 * attribute, but Chromium ignores it on forms, so a GET submit also sets
 * the referrer policy of the page (see setNoReferrerPolicy) just before the
 * browser loads the next page: on the submit event of a submit button, and
 * on the formdata event of a submit by a script (form.submit()), which has
 * no submit event. Forms submitted with POST are left alone.
 */
function addNoReferrerToGetForms() {
    var addNoReferrer = function (form) {
        if (!isGetForm(form)) {
            return;
        }
        var rel = (form.getAttribute('rel') || '').split(/\s+/).filter(function (value) {
            return value != '';
        });
        if (rel.indexOf('noreferrer') == -1) {
            rel.push('noreferrer');
            form.setAttribute('rel', rel.join(' '));
        }
    };
    Array.from(document.forms).forEach(addNoReferrer);
    var onSubmit = function (event) {
        if ((event.target instanceof HTMLFormElement) && isGetForm(event.target)) {
            addNoReferrer(event.target);
        }
    };
    document.addEventListener('submit', onSubmit, true);
    document.addEventListener('formdata', onSubmit, true);
}
/**
 * Makes the pagination links of the search containers of the page send no
 * Referer header, the same as the forms (see addNoReferrerToGetForms),
 * since the URL of the current page can be long enough that the request
 * is too large for the server. A pagination link is a link in a page
 * iterator (the page and items per page menus, and the first, previous,
 * next and last links), or a link to a page or a number of items per page
 * of a list (the cur and delta parameters). The links of the page get it
 * when the page is ready, and a link that the portlet adds later (for
 * example when it renders a menu again) gets it when it is clicked,
 * before the browser follows it.
 */
function addNoReferrerToPaginationLinks() {
    var paginationPattern = new RegExp('[?&]' + ns + '(cur|delta)=');
    var isPaginationLink = function (link) {
        return !!link.closest('.taglib-page-iterator, .lfr-pagination') || paginationPattern.test(link.href);
    };
    var addNoReferrer = function (link) {
        var rel = (link.getAttribute('rel') || '').split(/\s+/).filter(function (value) {
            return value != '';
        });
        if (rel.indexOf('noreferrer') == -1) {
            rel.push('noreferrer');
            link.setAttribute('rel', rel.join(' '));
        }
        link.setAttribute('referrerpolicy', 'no-referrer');
    };
    Array.from(document.querySelectorAll('a[href]')).forEach(function (link) {
        if (isPaginationLink(link)) {
            addNoReferrer(link);
        }
    });
    var onActivate = function (event) {
        var link = ((event.target instanceof Element) ? event.target.closest('a[href]') : null);
        if (link && isPaginationLink(link)) {
            addNoReferrer(link);
        }
    };
    ['mousedown', 'click', 'auxclick'].forEach(function (type) {
        document.addEventListener(type, onActivate, true);
    });
}
/**
 * Returns the parameters of the query string of the current page.
 */
function getPageParameters() {
    return new URLSearchParams(document.location.search);
}
/**
 * Shorthand for fetching an element with a namespaced ID.
 */
function querySelector(target) {
    return document.getElementById(ns + target);
}
/**
 * Utility function to extract the currently selected value of a
 * select box.
 */
function getSelectedValue(target) {
    var select = querySelector(target);
    if (!select || select.selectedIndex == -1) {
        return '';
    }
    return select.options[select.selectedIndex].value;
}
/**
 * Replaces a GMT date with a date in the user's current time zone, according to
 * their web browser.
 */
function replaceDate(target) {
    var labelNode = document.querySelector('label[for="' + ns + target + '"]');
    if (!labelNode) {
        return;
    }
    var containerNode = labelNode.parentElement;
    if (!containerNode) {
        return;
    }
    var dateNode = containerNode.childNodes[2];
    var oldDateText = dateNode.textContent;
    if (!oldDateText) {
        return;
    }
    var dateString = new Date(oldDateText.trim() + ' UTC').toString();
    if (dateString.indexOf(':') != -1) {
        dateNode.textContent = dateString;
    }
}
/**
 * Utility function replace the specified input element with the given HTML
 * view, creating a hidden input so that forms still submit properly.
 */
function replaceNode(oldNode, newHTML) {
    var newNode = document.createElement('span');
    newNode.innerHTML = newHTML;
    var newHiddenInputNode = document.createElement('input');
    newHiddenInputNode.setAttribute('type', 'hidden');
    newHiddenInputNode.setAttribute('name', oldNode.getAttribute('name') || '');
    newHiddenInputNode.setAttribute('id', oldNode.getAttribute('id') || '');
    if (oldNode.tagName.toLowerCase() == 'select') {
        var oldSelectNode = oldNode;
        newHiddenInputNode.value = oldSelectNode.options[oldSelectNode.selectedIndex].value;
    }
    else if (oldNode.innerHTML) {
        newHiddenInputNode.value = oldNode.innerHTML;
    }
    else {
        newHiddenInputNode.setAttribute('value', oldNode.getAttribute('value') || '');
    }
    var parentElement = oldNode.parentElement;
    parentElement.replaceChild(newHiddenInputNode, oldNode);
    parentElement.insertBefore(newNode, newHiddenInputNode);
}
/**
 * Returns a link to the ticket.
 */
function getTicketLink(className, ticket, title) {
    if (ticket.toUpperCase() != ticket) {
        return ticket;
    }
    var ticketURL = 'https://liferay.atlassian.net/browse/' + ticket;
    if (className) {
        var productVersionElement = querySelector('patcherProductVersionId');
        var productVersionId = productVersionElement.value;
        var projectVersionElement = querySelector('patcherProjectVersionId');
        var projectVersionId = projectVersionElement.value;
        var params = {
            advancedSearch: true,
            andOperator: true,
            patcherFixName: ticket,
            patcherProductVersionId: productVersionId,
            patcherProjectVersionIdFilter: projectVersionId
        };
        ticketURL = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher?' + getQueryString(params);
    }
    if (!title) {
        title = ticket;
    }
    return '<a class="nowrap ' + className + '" href="' + ticketURL + '" title="' + title + '" target="_blank">' + ticket + '</a>';
}
/**
 * Compares two tickets.
 */
function compareTicket(a, b) {
    var aParts = a.split('-');
    var bParts = b.split('-');
    if (aParts[0] != bParts[0]) {
        return aParts[0] > bParts[0] ? 1 : -1;
    }
    if ((aParts.length == 1) || (bParts.length == 1)) {
        return bParts.length - aParts.length;
    }
    return parseInt(aParts[1]) - parseInt(bParts[1]);
}
/**
 * Converts the provided list of tickets into a nice HTML version.
 */
function getTicketLinks(text, className) {
    return text.split(',').map(x => x.trim()).sort(compareTicket).map(getTicketLink.bind(null, className)).join(', ');
}
var spinnerMax = 0;
var spinnerCurrent = 0;
/**
 * Adds a spinner
 */
function addSpinner(max) {
    var spinnerOverlay = document.createElement('div');
    spinnerOverlay.setAttribute('id', 'spinner-overlay');
    spinnerOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background-color: rgba(255, 255, 255, 0.7); /* Semi-transparent background */
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999; /* Ensures it sits above other content */
        transition: opacity 0.2s ease-in-out;
      `;
    var spinnerContainer = document.createElement('div');
    spinnerContainer.style.cssText = `
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
    `;
    var spinner = document.createElement('div');
    spinner.style.cssText = `
        width: 80px;
        height: 80px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #3498db; /* Color of spinning arc */
        border-radius: 50%;
        animation: spin 1s linear infinite;
      `;
    spinnerContainer.appendChild(spinner);
    if (max !== undefined && max !== null) {
        spinnerMax = max;
        spinnerCurrent = 0;
        var spinnerProgress = document.createElement('div');
        spinnerProgress.setAttribute('id', 'spinner-progress');
        spinnerProgress.style.cssText = `
            position: absolute;
            font-family: sans-serif;
            font-size: 14px;
            font-weight: bold;
            color: #333;
        `;
        spinnerProgress.textContent = `0/${max}`;
        spinnerContainer.appendChild(spinnerProgress);
    }
    spinnerOverlay.appendChild(spinnerContainer);
    document.body.appendChild(spinnerOverlay);
}
/**
 * Updates the spinner progress
 */
function updateSpinner(step = 1) {
    spinnerCurrent += step;
    var spinnerProgress = document.getElementById('spinner-progress');
    if (spinnerProgress) {
        spinnerProgress.textContent = `${spinnerCurrent}/${spinnerMax}`;
    }
}
/**
 * Adds a spinner
 */
function removeSpinner() {
    var spinnerOverlay = document.getElementById('spinner-overlay');
    if (!spinnerOverlay) {
        return;
    }
    spinnerOverlay.remove();
}
/**
 * Replaces any links that would have opened in a modal dialog / popup
 * window with one that opens in a regular new window.
 */
function replacePopupWindowLinks() {
    var buttons = document.querySelectorAll('button[onclick]');
    for (var i = 0; i < buttons.length; i++) {
        var attributes = buttons[i].attributes;
        var onclickAttribute = attributes['onclick'];
        var onclickValue = onclickAttribute.value;
        if (onclickValue.indexOf('javascript:') == 0) {
            onclickValue = onclickValue.substring('javascript:'.length);
        }
        onclickValue = onclickValue.replace(/Liferay.Patcher.openWindow\('([^']*)',[^\)]*/g, "window.open('$1','_blank'");
        onclickValue = onclickValue.replace('?p_p_state=pop_up', '');
        onclickValue = onclickValue.replace('&p_p_state=pop_up', '');
        onclickAttribute.value = onclickValue;
    }
}
/**
 * Replaces any links to a jenkins fix pack builder result with a link that
 * ends with '/consoleText' to take you directly to the build log.
 */
function replaceJenkinsLinks() {
    var consolePath = 'consoleText';
    var statusLabel = document.querySelector('label[for="_1_WAR_osbpatcherportlet_status"]');
    if (statusLabel) {
        var statusLabelSibling = statusLabel.nextSibling;
        if (statusLabelSibling) {
            if ('Compiling' == (statusLabelSibling.textContent || '').trim()) {
                consolePath = 'console';
            }
        }
    }
    var links = document.querySelectorAll('a[href*="/job/fixpack-builder"]:not([href*="' + consolePath + '"])');
    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        if (href.charAt(href.length - 1) != '/') {
            href += '/';
        }
        links[i].setAttribute('href', href + consolePath);
    }
    links = document.querySelectorAll('a[href*="/job/build-hotfix"]:not([href*="/artifact/"])');
    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        if (href.charAt(href.length - 1) != '/') {
            href += '/';
        }
        links[i].setAttribute('href', href + 'artifact/release/release-data/build/');
    }
    links = document.querySelectorAll('a[href*="//test-5-2/"]');
    for (var i = 0; i < links.length; i++) {
        var oldHREF = links[i].getAttribute('href');
        var newHREF = oldHREF.replace(/\/\/test-5-2\//gi, '//test-5-2.liferay.com/');
        links[i].setAttribute('href', newHREF);
    }
}
/**
 * Looks up the 6.2 fix pack.
 */
var fixPackMetadata = null;
function getFixPack() {
    var projectNode = querySelector('patcherProjectVersionId');
    var versionId = '';
    var baseTag = '';
    if (projectNode.tagName.toLowerCase() == 'input') {
        var projectInputElement = projectNode;
        versionId = projectInputElement.value;
        var container = projectNode.parentElement;
        var versionNode = container.querySelector('a');
        baseTag = versionNode.textContent || '';
    }
    else {
        var projectSelectNode = projectNode;
        if (projectSelectNode.selectedIndex == -1) {
            return null;
        }
        var versionElement = projectSelectNode.options[projectSelectNode.selectedIndex];
        versionId = versionElement.value;
        baseTag = (versionElement.textContent || '').trim();
    }
    if (fixPackMetadata && fixPackMetadata.versionId == versionId) {
        return fixPackMetadata;
    }
    if (baseTag.indexOf('6.2') == 0) {
        fixPackMetadata = get62FixPack(versionId);
    }
    else {
        fixPackMetadata = {
            'tag': baseTag,
            'name': baseTag,
            'versionId': versionId
        };
    }
    return fixPackMetadata;
}
function get62FixPack(versionId) {
    var fixPackListURL = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/fix_packs?' + getQueryString({ delta: 200 });
    var oldNode = querySelector('patcherFixName');
    if (!oldNode) {
        oldNode = querySelector('patcherBuildName');
    }
    var baseTag = '';
    var value = oldNode ? oldNode.value : '';
    var fixPackName = value.split(',').filter(x => x.indexOf('portal-') == 0)[0];
    if (fixPackName) {
        var xhr1 = new XMLHttpRequest();
        xhr1.open('GET', fixPackListURL, false);
        xhr1.onload = function () {
            // https://stackoverflow.com/questions/20583396/queryselectorall-to-html-from-another-page
            var container1 = document.implementation.createHTMLDocument().documentElement;
            container1.innerHTML = xhr1.responseText;
            var fixPackURL = Array.from(container1.querySelectorAll('table tbody tr td a'))
                .filter(x => (x.textContent || '').trim() == fixPackName)
                .map(x => x.getAttribute('href'))[0];
            var xhr2 = new XMLHttpRequest();
            xhr2.open('GET', fixPackURL, false);
            xhr2.onload = function () {
                // https://stackoverflow.com/questions/20583396/queryselectorall-to-html-from-another-page
                var container2 = document.implementation.createHTMLDocument().documentElement;
                container2.innerHTML = xhr2.responseText;
                var gitHashLabelNode = container2.querySelector('label[for="' + ns + 'git-hash"]');
                if (!gitHashLabelNode) {
                    return;
                }
                var gitHashLabelParentElement = gitHashLabelNode.parentElement;
                var gitHubNode = gitHashLabelParentElement.querySelector('a');
                if (gitHubNode) {
                    var gitHubURL = gitHubNode.getAttribute('href');
                    baseTag = gitHubURL.substring(gitHubURL.indexOf('...') + 3);
                }
            };
            xhr2.setRequestHeader('Cache-Control', 'no-cache, no-store, max-age=0');
            xhr2.setRequestHeader('Pragma', 'no-cache');
            xhr2.send(null);
        };
        xhr1.setRequestHeader('Cache-Control', 'no-cache, no-store, max-age=0');
        xhr1.setRequestHeader('Pragma', 'no-cache');
        xhr1.send(null);
    }
    if (!baseTag) {
        var versionLabel = document.querySelector('label[for="' + ns + 'patcherProjectVersionId"]');
        var versionHolder = versionLabel.parentElement;
        var versionNode = versionHolder.querySelector('a');
        var fixPackName = '';
        if (versionNode) {
            fixPackName = versionNode.textContent || '';
        }
        else {
            var versionOption = versionHolder.querySelector('option[selected]');
            if (versionOption == null) {
                var versionSelect = versionHolder.querySelector('select');
                versionOption = versionSelect.querySelector('option[value="' + versionSelect.value + '"]');
            }
            fixPackName = (versionOption.textContent || '').trim();
        }
        baseTag = (fixPackName.indexOf(' ') == -1) ? 'fix-pack-base-6210' : 'fix-pack-base-6210-' + fixPackName.toLowerCase().substring(fixPackName.indexOf(' ') + 1);
    }
    return {
        'tag': baseTag,
        'name': fixPackName,
        'versionId': versionId
    };
}
/**
 * Replaces the plain text branch name with a link to GitHub.
 */
function replaceBranchName() {
    var branchNode = querySelector('committish');
    var gitRemoteNode = querySelector('gitRemoteURL');
    if (!branchNode || !gitRemoteNode || !branchNode.readOnly) {
        return;
    }
    var fixPack = getFixPack();
    if (!fixPack) {
        return;
    }
    var baseTag = fixPack.tag;
    var branchName = branchNode.value;
    var gitRemoteURL = gitRemoteNode.value;
    var gitRemotePath = gitRemoteURL.substring(gitRemoteURL.indexOf(':') + 1, gitRemoteURL.lastIndexOf('.git'));
    var gitRemoteUser = gitRemotePath.substring(0, gitRemotePath.indexOf('/'));
    var gitHubPath = 'https://github.com/' + gitRemotePath;
    replaceNode(branchNode, '<a href="https://github.com/liferay/liferay-portal-ee/compare/' + baseTag + '...' + gitRemoteUser + ':' + branchName + '">' + branchName + '</a>');
    replaceNode(gitRemoteNode, '<a href="' + gitHubPath + '">' + gitRemoteURL + '</a>');
}
function replaceReadOnlySelect(name, text, link) {
    var select = querySelector(name);
    if (!select || !select.disabled) {
        return;
    }
    if (link) {
        replaceNode(select, '<a href="' + link + '">' + text + '</a>');
    }
    else {
        replaceNode(select, select.options[select.selectedIndex].textContent || 'unknown');
    }
}
var liferayVersions = ['', '6.x', '7.0', '7.1', '7.2', '7.3', '7.4', 'Quarterly'];
/**
 * Determines the broad Liferay version (e.g. '7.4') that a product
 * version select option's text belongs to, based on the same text
 * patterns used to tag the options in addProductVersionFilter. The
 * 'Quarterly Releases' option has a broad version of its own, so that
 * 7.4 shows only the DXP 7.4 and Portal 7.4 options.
 */
function getProductVersionLiferayVersion(optionText) {
    if (optionText.trim() == 'Quarterly Releases') {
        return 'Quarterly';
    }
    for (var i = 1; i < liferayVersions.length; i++) {
        if ((optionText.indexOf('DXP ' + liferayVersions[i]) != -1) || (optionText.indexOf('Portal ' + liferayVersions[i]) != -1)) {
            return liferayVersions[i];
        }
    }
    return null;
}
/**
 * Removes the options from a project version select whose text doesn't
 * belong to the given broad Liferay version, so that the create fix
 * page's project version select only shows versions relevant to the
 * selected product version.
 */
function pruneProjectVersionOptions(select, liferayVersion) {
    if ((liferayVersion == '7.4') || (liferayVersion == 'Quarterly')) {
        var versionString = (liferayVersion == '7.4') ? '7.4.13-' : '.q';
        for (var i = select.options.length - 1; i >= 0; i--) {
            var version = (select.options[i].textContent || '').trim();
            if ((version != '') && (version.indexOf(versionString) == -1)) {
                select.options[i].remove();
            }
        }
    }
    else {
        var versionString = '-' + liferayVersion.replace('.', '') + '10';
        for (var i = select.options.length - 1; i >= 0; i--) {
            var version = (select.options[i].textContent || '').trim();
            if ((version != '') && (version.indexOf(versionString) == -1)) {
                select.options[i].remove();
            }
        }
    }
}
/**
 * Returns whether the current page is the fixes list.
 */
function isFixesListPage() {
    var activeTab = document.querySelector('.tab.active');
    return !!activeTab && ((activeTab.textContent || '').trim() == 'Fixes') &&
        (document.location.pathname.indexOf('/create') == -1);
}
/**
 * Returns the text of the keywords search input of the page (the input
 * named keywords, or the one of the fixes list search toolbar), or an
 * empty string if the page has no such input.
 */
function getKeywordsInputValue() {
    var keywordsElement = (document.getElementById('toggle_id_patcher_fix_searchkeywords') ||
        document.getElementsByName(ns + 'keywords')[0] || null);
    return keywordsElement ? keywordsElement.value.trim() : '';
}
/**
 * Adds a new element to the page to allow you to select from a list of
 * Liferay versions before choosing a product version. Only applies on
 * the create pages, since on other pages (e.g. viewing an existing build
 * or fix) this select is either disabled or not meant to have its
 * defaults second-guessed. The lists have a search panel instead (see
 * enhanceSearchToggle).
 */
function addProductVersionFilter() {
    var productVersionSelect = querySelector('patcherProductVersionId');
    if (!productVersionSelect) {
        return;
    }
    if (productVersionSelect.disabled) {
        var metadata = getFixPack();
        var patcherTagName = metadata.tag;
        var branchName = metadata.name;
        replaceReadOnlySelect('patcherProductVersionId', null, null);
        replaceReadOnlySelect('patcherProjectVersionId', branchName, 'https://github.com/liferay/liferay-portal-ee/tree/' + patcherTagName);
        return;
    }
    if (document.location.pathname.indexOf('/create') == -1) {
        return;
    }
    var selectedVersion = null;
    for (var i = 0; i < productVersionSelect.options.length; i++) {
        var option = productVersionSelect.options[i];
        var liferayVersion = getProductVersionLiferayVersion(option.textContent || '');
        if (liferayVersion) {
            option.setAttribute('data-liferay-version', liferayVersion);
        }
        if (option.selected) {
            selectedVersion = option.getAttribute('data-liferay-version');
        }
    }
    var hadSelectedVersion = !!selectedVersion;
    if (!selectedVersion) {
        selectedVersion = 'Quarterly';
    }
    var liferayVersionSelect = document.createElement('select');
    liferayVersionSelect.id = ns + 'liferayVersion';
    for (var i = 0; i < liferayVersions.length; i++) {
        var option = document.createElement('option');
        option.value = liferayVersions[i];
        option.selected = (selectedVersion == liferayVersions[i]);
        option.textContent = liferayVersions[i];
        liferayVersionSelect.appendChild(option);
    }
    ;
    liferayVersionSelect.addEventListener('change', updateProductVersionSelect);
    productVersionSelect.addEventListener('change', setTimeout.bind(null, updateProjectVersionOrder, 500));
    // Keep the two product selects on one line of the form row grid.
    var productVersionContainer = document.createElement('span');
    productVersionContainer.classList.add('patcher-inline-fields');
    productVersionSelect.parentElement.insertBefore(productVersionContainer, productVersionSelect);
    productVersionContainer.appendChild(liferayVersionSelect);
    productVersionContainer.appendChild(productVersionSelect);
    if (hadSelectedVersion && selectedVersion) {
        productVersionSelect.setAttribute('data-liferay-version', selectedVersion);
        addProjectVersionFilter(productVersionSelect, selectedVersion);
    }
    else {
        updateProductVersionSelect();
    }
    var addCreateProjectVersionFilterInput = function () {
        var projectVersionSelect = querySelector('patcherProjectVersionId');
        if (projectVersionSelect && !projectVersionSelect.disabled) {
            addProjectVersionFilterInput(projectVersionSelect);
        }
    };
    new MutationObserver(debounce(addCreateProjectVersionFilterInput, 100)).observe(document.body, {
        childList: true,
        subtree: true,
    });
    addCreateProjectVersionFilterInput();
}
var projectVersionInputCount = 0;
var projectVersionSelectsWithInput = new WeakSet();
/**
 * Returns the texts of the project version options, from the newest
 * version to the oldest. A filter select keeps its option without a
 * value (for example 'All') at the start, so that the filter can be
 * removed. On the create pages, Quarterly Releases keeps only the
 * quarterly versions, the same as the fixes list.
 */
function getProjectVersionTexts(projectVersionSelect) {
    var isFilter = projectVersionSelect.name == (ns + 'patcherProjectVersionIdFilter');
    var pattern = null;
    var productVersionSelect = querySelector('patcherProductVersionId');
    if (!isFilter && productVersionSelect && (productVersionSelect.selectedIndex != -1)) {
        var productVersionText = (productVersionSelect.options[productVersionSelect.selectedIndex].textContent || '').trim();
        if (productVersionText == 'Quarterly Releases') {
            pattern = getProductProjectVersionPattern(productVersionText);
        }
    }
    var emptyValueTexts = [];
    var versionTexts = [];
    for (var i = 0; i < projectVersionSelect.options.length; i++) {
        var option = projectVersionSelect.options[i];
        var text = (option.textContent || '').trim();
        if (text == '') {
            continue;
        }
        if (option.value != '') {
            if (!pattern || pattern.test(text)) {
                versionTexts.push(text);
            }
        }
        else if (isFilter) {
            emptyValueTexts.push(text);
        }
    }
    // Newest first by the version (see getLiferayVersion), so that for
    // example the quarterly releases come before the fix packs and the
    // marketplace versions, and then by name for the same version.
    return emptyValueTexts.concat(versionTexts.sort(function (a, b) {
        return (getLiferayVersion(b) - getLiferayVersion(a)) || b.localeCompare(a, 'en', { numeric: true });
    }));
}
/**
 * Returns true if the page or the query string selects a project version
 * in the given select of a create page. The page can mark the version
 * with the selected attribute, and the query string can name the version.
 * Use as Build Template (templatePatcherBuildId in the query string)
 * selects the version of the template without the selected attribute.
 */
function isProjectVersionPreselected(projectVersionSelect) {
    if (new RegExp(ns + 'templatePatcherBuildId=\\d+').test(document.location.search)) {
        return true;
    }
    var match = new RegExp(ns + 'patcherProjectVersionId=(\\d+)').exec(document.location.search);
    return Array.from(projectVersionSelect.options).some(function (option) {
        return option.hasAttribute('selected') || (match && (option.value == match[1]));
    });
}
/**
 * Creates a text input with a list of choices. Typing in the input
 * filters the list. When the input text is equal to a choice, the input
 * calls onSelect with that text. When the input gets the focus, it is
 * cleared, so that the list shows the first choices. The list (a datalist)
 * only has the choices that have the text of the input, at most
 * versionInputOptionCount of them, since a datalist with hundreds of
 * options is slow to filter as the user types.
 */
var versionInputOptionCount = 50;
function createVersionInput(placeholder, onSelect) {
    var dataList = document.createElement('datalist');
    dataList.id = ns + 'projectVersionList' + (++projectVersionInputCount);
    var input = document.createElement('input');
    input.setAttribute('list', dataList.id);
    input.style.minWidth = '16em';
    input.type = 'text';
    var selectedText = '';
    var texts = [];
    var shownFilter = null;
    // Fills the list with the first choices that have the given text (in
    // any case), in the order of the choices. The browser filters the list
    // the same way, so the list has the choices that it would show.
    var showOptions = function (text) {
        var filter = text.trim().toLowerCase();
        if (filter == shownFilter) {
            return;
        }
        shownFilter = filter;
        var fragment = document.createDocumentFragment();
        var count = 0;
        for (var i = 0; (i < texts.length) && (count < versionInputOptionCount); i++) {
            if ((filter == '') || (texts[i].toLowerCase().indexOf(filter) != -1)) {
                var option = document.createElement('option');
                option.value = texts[i];
                fragment.appendChild(option);
                count++;
            }
        }
        dataList.innerHTML = '';
        dataList.appendChild(fragment);
    };
    var selectText = function () {
        var text = input.value.trim();
        if (texts.indexOf(text) == -1) {
            return;
        }
        if (text != selectedText) {
            onSelect(text);
        }
        else {
            // A pick of the selected text changes nothing, so the input
            // gives up the focus, and the next click clears it again.
            input.blur();
        }
    };
    input.addEventListener('blur', function () {
        if (!input.value.trim()) {
            input.value = selectedText;
        }
    });
    input.addEventListener('change', selectText);
    input.addEventListener('focus', function () {
        input.value = '';
        showOptions('');
    });
    input.addEventListener('input', function (event) {
        showOptions(input.value);
        if (event.inputType != 'insertText') {
            selectText();
        }
    });
    return {
        dataList: dataList,
        input: input,
        insert: function (parentElement, nextSibling) {
            parentElement.insertBefore(input, nextSibling);
            parentElement.insertBefore(dataList, nextSibling);
        },
        setSelectedText: function (text) {
            // A change of a focused input with an open list can make the browser
            // close the list, so the input only changes when the text changes.
            if (text == selectedText) {
                return;
            }
            selectedText = text;
            input.placeholder = text || placeholder;
            if (document.activeElement != input) {
                input.value = text;
            }
        },
        hasText: function (text) {
            return texts.indexOf(text) != -1;
        },
        setTexts: function (newTexts) {
            texts = newTexts;
            shownFilter = null;
            showOptions((document.activeElement == input) ? input.value : '');
        }
    };
}
/**
 * Replaces a project version select with a text input that has a list of
 * the project versions. The select stays in the form but is hidden, and a
 * pick from the list selects the same version in the select. Called once
 * the portlet's own AJAX call populates the project version select of a
 * create page, and also for any other page's project version filter
 * select (see sortProjectVersionIdFilterSelects). A given select gets an
 * input only once, tracked in a WeakSet rather than by a fixed input id,
 * since there can be more than one such select on the same page. A
 * WeakSet and not an attribute, since the portlet can replace the select
 * with a copy of it, and the copy must get an input of its own. If the
 * portlet replaces the select, the input of the old select
 * is removed, and projectVersionIdReady does not fire again, so that
 * updateFromQueryString does not undo the choices of the user. A create
 * page select starts without a version, so that the user must pick one,
 * except when the page or the query string selects one (for example Use
 * as Build Template).
 */
function addProjectVersionFilterInput(projectVersionSelect) {
    if (projectVersionSelectsWithInput.has(projectVersionSelect)) {
        return;
    }
    projectVersionSelectsWithInput.add(projectVersionSelect);
    var oldElements = Array.from(projectVersionSelect.parentElement.children).filter(function (element) {
        return element.classList.contains('project-version-input');
    });
    var isReplacement = oldElements.length > 0;
    for (var i = 0; i < oldElements.length; i++) {
        oldElements[i].remove();
    }
    var isFilter = projectVersionSelect.name == (ns + 'patcherProjectVersionIdFilter');
    var isPicked = false;
    var versionInput = createVersionInput('Select a project version', function (text) {
        var option = Array.from(projectVersionSelect.options).find(function (option) {
            return (option.textContent || '').trim() == text;
        });
        isPicked = true;
        projectVersionSelect.value = option.value;
        projectVersionSelect.dispatchEvent(new Event('change', { bubbles: true }));
    });
    var updateVersionInput = function () {
        versionInput.setTexts(getProjectVersionTexts(projectVersionSelect));
        if (!isFilter && !isPicked && !isProjectVersionPreselected(projectVersionSelect)) {
            projectVersionSelect.selectedIndex = -1;
            versionInput.setSelectedText('');
            return;
        }
        var selectedOption = projectVersionSelect.options[projectVersionSelect.selectedIndex];
        var selectedText = selectedOption ? (selectedOption.textContent || '').trim() : '';
        versionInput.setSelectedText(versionInput.hasText(selectedText) ? selectedText : '');
    };
    versionInput.dataList.classList.add('project-version-input');
    versionInput.input.classList.add('project-version-input');
    versionInput.input.required = !isFilter;
    projectVersionSelect.style.display = 'none';
    versionInput.insert(projectVersionSelect.parentElement, projectVersionSelect);
    projectVersionSelect.addEventListener('change', updateVersionInput);
    new MutationObserver(function () {
        isPicked = false;
        updateVersionInput();
    }).observe(projectVersionSelect, {
        childList: true,
        subtree: true,
    });
    updateVersionInput();
    if (!isReplacement) {
        Liferay.fire('projectVersionIdReady');
    }
}
/**
 * Returns a pattern that matches the project versions of the given
 * product, or null if the fixes list does not filter the versions of
 * the product.
 */
function getProductProjectVersionPattern(productVersionText) {
    var fixPackNames = {
        'DXP 7.0': 'de-[0-9]+-7010',
        'DXP 7.1': 'dxp-[0-9]+-7110',
        'DXP 7.2': 'dxp-[0-9]+-7210',
        'DXP 7.3': 'dxp-[0-9]+-7310'
    };
    if (fixPackNames[productVersionText]) {
        return new RegExp('^fix-pack-' + fixPackNames[productVersionText] + '(-private)?$');
    }
    if (productVersionText == 'DXP 7.4') {
        return /^7\.4\.13-u[0-9]+$/;
    }
    if (productVersionText == 'Quarterly Releases') {
        return /[0-9]{4}\.q[0-9]+\.[0-9]+/;
    }
    return null;
}
/**
 * Returns the URL of the builds list of the current account, with the
 * given filters changed. A filter with an empty value is removed, and
 * the list starts again on the first page. The URL is an advanced search,
 * which finds nothing with a keywords parameter, so the keywords (the
 * ones of the keywords search input, or else the ones of the current URL)
 * become the build name instead.
 */
function getAccountBuildsListURL(filters) {
    var params = new URLSearchParams(getPageParameters().toString());
    params.set(ns + 'advancedSearch', 'true');
    params.set(ns + 'andOperator', 'true');
    params.delete(ns + 'cur');
    // Keeps the keywords that the user typed after the page loaded, as the
    // build name of the advanced search.
    var keywords = (document.getElementsByName(ns + 'keywords').length > 0) ? getKeywordsInputValue() :
        (params.get(ns + 'keywords') || params.get(ns + 'patcherBuildName') || '');
    params.delete(ns + 'keywords');
    if (keywords) {
        params.set(ns + 'patcherBuildName', keywords);
    }
    else {
        params.delete(ns + 'patcherBuildName');
    }
    Object.keys(filters).forEach(function (key) {
        if (filters[key]) {
            params.set(ns + key, filters[key]);
        }
        else {
            params.delete(ns + key);
        }
    });
    return 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/accounts/view?' + params.toString();
}
/**
 * Returns the value of the given namespaced parameter of the current page
 * (see getPageParameters), or null if the page does not have it.
 */
function getNamespacedParameter(name) {
    return getPageParameters().get(ns + name);
}
/**
 * Returns whether the given product version text is the product that a
 * pick of the given broad Liferay version selects, for example DXP 7.3
 * for 7.3, and Quarterly Releases for Quarterly.
 */
function isDefaultProductVersionText(liferayVersion, productVersionText) {
    return (liferayVersion == 'Quarterly') ?
        (productVersionText.trim() == 'Quarterly Releases') :
        (productVersionText.trim() == 'DXP ' + liferayVersion);
}
/**
 * Returns the URL of the current list with the given filters changed (a
 * null value removes the filter), on the first page: for the builds list
 * of an account, the builds of the account (see getAccountBuildsListURL),
 * and for another list, the current URL with the filters changed.
 */
function getListFilterURL(filters) {
    if (document.location.pathname.indexOf('/accounts/view') != -1) {
        return getAccountBuildsListURL(filters);
    }
    var params = new URLSearchParams(getPageParameters().toString());
    params.delete(ns + 'cur');
    Object.keys(filters).forEach(function (key) {
        var value = filters[key];
        if (value) {
            params.set(ns + key, value);
        }
        else {
            params.delete(ns + key);
        }
    });
    return document.location.origin + document.location.pathname + '?' + params.toString();
}
/**
 * The columns of the tables of a list whose values become links to the list
 * filtered by that value (see addFilterColumnLinks): the header of the
 * column, the name of the select of the page whose options give the value
 * of each text, and the URL of a value. A project version filter is an
 * advanced search. A product filter removes the project version filter,
 * since a project version belongs to one product.
 */
var filterColumns = [
    {
        header: 'Project Version',
        selectName: 'patcherProjectVersionIdFilter',
        getURL: function (value) {
            return getListFilterURL({ advancedSearch: 'true', patcherProjectVersionIdFilter: value });
        }
    },
    {
        header: 'Product',
        selectName: 'patcherProductVersionId',
        getURL: function (value) {
            return getListFilterURL({ patcherProductVersionId: value, patcherProjectVersionIdFilter: null });
        }
    }
];
/**
 * Turns the values of the filter columns (see filterColumns) of the tables
 * of a list (for example the Product and Project Version columns of the
 * fixes list, or the Project Version column of the builds list of an
 * account) into links to the list filtered by that value. The value of a
 * cell is the option of the select of the column with the same text (the
 * select with the most options, if the page has more than one), and a
 * cell without such an option, or that already has a link, stays as it
 * is. The links send no Referer header, the same as the pagination links
 * (see addNoReferrerToPaginationLinks). Since the table can be created again (for example by the
 * search container of the portlet), the cells are checked again whenever
 * the page changes.
 */
function addFilterColumnLinks() {
    var getValues = function (selectName) {
        var select = Array.from(document.getElementsByName(ns + selectName)).filter(function (element) {
            return element.tagName == 'SELECT';
        }).sort(function (a, b) {
            return b.options.length - a.options.length;
        })[0];
        var values = {};
        if (select) {
            Array.from(select.options).forEach(function (option) {
                var text = (option.textContent || '').trim();
                if ((option.value != '') && (option.value != '0') && text) {
                    values[text] = option.value;
                }
            });
        }
        return values;
    };
    var update = function () {
        filterColumns.forEach(function (column) {
            var values = getValues(column.selectName);
            if (Object.keys(values).length == 0) {
                return;
            }
            Array.from(document.querySelectorAll('table')).forEach(function (table) {
                var index = Array.from(table.querySelectorAll('thead th')).findIndex(function (headerCell) {
                    return (headerCell.textContent || '').trim() == column.header;
                });
                if (index == -1) {
                    return;
                }
                Array.from(table.querySelectorAll('tbody tr')).forEach(function (row) {
                    var cell = row.cells[index];
                    if (!cell || (cell.children.length > 0)) {
                        return;
                    }
                    var text = (cell.textContent || '').trim();
                    var value = values[text];
                    if (!value) {
                        return;
                    }
                    var link = document.createElement('a');
                    link.href = column.getURL(value);
                    link.textContent = text;
                    link.title = 'Show only ' + text;
                    link.setAttribute('rel', 'noreferrer');
                    link.setAttribute('referrerpolicy', 'no-referrer');
                    cell.textContent = '';
                    cell.appendChild(link);
                });
            });
        });
    };
    update();
    new MutationObserver(debounce(update, 300)).observe(document.body, {
        childList: true,
        subtree: true,
    });
}
/**
 * A keyword search of the fixes list ignores the project version filter.
 * If a project version is selected, the search becomes an advanced search
 * with the keywords as the fix name, also when the keywords are empty.
 * After an advanced search, the keywords input shows that fix name.
 */
function addKeywordsProjectVersionFilter() {
    var keywordsElement = document.getElementById('toggle_id_patcher_fix_searchkeywords');
    if (!keywordsElement || !keywordsElement.form) {
        return;
    }
    var form = keywordsElement.form;
    var isAdvancedSearch = getNamespacedParameter('advancedSearch') == 'true';
    var patcherFixName = getNamespacedParameter('patcherFixName');
    if (isAdvancedSearch && patcherFixName && !keywordsElement.value) {
        keywordsElement.value = patcherFixName;
    }
    document.addEventListener('submit', function (event) {
        if (event.target != form) {
            return;
        }
        var advancedSearchElement = form.elements[ns + 'advancedSearch'];
        var patcherFixNameElement = form.elements[ns + 'patcherFixName'];
        var projectVersionSelect = form.elements[ns + 'patcherProjectVersionIdFilter'];
        if (!advancedSearchElement || !patcherFixNameElement || !projectVersionSelect || !projectVersionSelect.value) {
            return;
        }
        // With the two search modes (see enhanceSearchToggle), the keywords
        // are disabled in the advanced search, and the project version is
        // disabled in the basic search, which then stays a basic search.
        if (keywordsElement.disabled || projectVersionSelect.disabled) {
            return;
        }
        advancedSearchElement.value = 'true';
        patcherFixNameElement.value = keywordsElement.value.trim();
        keywordsElement.value = '';
    }, true);
}
function addProjectVersionFilter(productVersionSelect, selectedVersion) {
    var projectVersionSelect = querySelector('patcherProjectVersionId');
    if (projectVersionSelect) {
        return;
    }
    var projectVersionSelectFilter = querySelector('patcherProjectVersionIdFilter');
    if (!projectVersionSelectFilter) {
        return;
    }
    projectVersionSelect = projectVersionSelectFilter.cloneNode(true);
    pruneProjectVersionOptions(projectVersionSelect, selectedVersion);
    groupAndSortOptions(projectVersionSelect);
    var versionContainer = productVersionSelect.parentElement;
    versionContainer.appendChild(projectVersionSelect);
    addProjectVersionFilterInput(projectVersionSelect);
    var advancedSearchElement = document.getElementById('toggle_id_patcher_fix_searchadvancedSearch');
    var re = new RegExp(ns + 'patcherProjectVersionIdFilter=(\\d+)');
    var match = re.exec(document.location.search);
    if (match) {
        var patcherProjectVersionId = match[1];
        var option = projectVersionSelect.querySelector('option[value="' + patcherProjectVersionId + '"]');
        if (option) {
            option.selected = true;
            advancedSearchElement.value = 'true';
        }
        else {
            var parameterString = ns + 'patcherProjectVersionIdFilter=' + patcherProjectVersionId + '&';
            document.location.search = document.location.search.replace(parameterString, '');
        }
    }
    var keywordsElement = document.getElementById('toggle_id_patcher_fix_searchkeywords');
    re = new RegExp(ns + 'patcherFixName=([^&]+)');
    match = re.exec(document.location.search);
    if (match) {
        keywordsElement.value = match[1];
    }
    projectVersionSelect.addEventListener('change', function () {
        document.location.href = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher?' +
            getQueryString({
                'advancedSearch': 'true',
                'andOperator': 'true',
                'statusFilter': '100',
                'patcherFixName': '',
                'patcherProductVersionId': productVersionSelect.options[productVersionSelect.selectedIndex].value,
                'patcherProjectVersionIdFilter': projectVersionSelect.options[projectVersionSelect.selectedIndex].value
            });
    });
}
/**
 * Converts the tag name into a seven digit version number that can be
 * used for sorting. First four digits are the base version (7010, 7110),
 * and the remander are the fix pack level.
 */
function getLiferayVersion(version) {
    if (version.trim() == '') {
        return 0;
    }
    else if (version.indexOf('marketplace-') != -1) {
        // The suffix is the four digit version at the end (before -private),
        // since the name of the app can also have -private in it (for example
        // marketplace-social-private-messaging-1.0.0-7010).
        var suffixMatcher = /-([0-9]{4})(?:-private)?$/.exec(version);
        return suffixMatcher ? parseInt(suffixMatcher[1]) * 1000 : 0;
    }
    else if (version.indexOf('fix-pack-de-') != -1) {
        var pos = version.indexOf('-', 12);
        var deVersion = version.substring(12, pos);
        var shortVersion = version.substring(pos + 1);
        pos = shortVersion.indexOf('-private');
        if (pos != -1) {
            shortVersion = shortVersion.substring(0, pos);
        }
        return parseInt(shortVersion) * 1000 + parseInt(deVersion);
    }
    else if (version.indexOf('fix-pack-dxp-') != -1) {
        var pos = version.indexOf('-', 13);
        var deVersion = version.substring(13, pos);
        var shortVersion = version.substring(pos + 1);
        pos = shortVersion.indexOf('-private');
        if (pos != -1) {
            shortVersion = shortVersion.substring(0, pos);
        }
        return parseInt(shortVersion) * 1000 + parseInt(deVersion);
    }
    else if (version.indexOf('fix-pack-base-') != -1) {
        var shortVersion = version.substring('fix-pack-base-'.length);
        var pos = shortVersion.indexOf('-private');
        if (pos != -1) {
            shortVersion = shortVersion.substring(0, pos);
        }
        pos = shortVersion.indexOf('-');
        if (pos == -1) {
            return parseInt(shortVersion) * 1000;
        }
        return parseInt(shortVersion.substring(0, pos)) * 1000 + parseInt(shortVersion.substring(pos + 3));
    }
    else if (version.indexOf('-ga1') != -1) {
        var shortVersionMatcher = /^([0-9]*)\.([0-9]*)\.([0-9]*)/.exec(version);
        var shortVersion = shortVersionMatcher[1] + shortVersionMatcher[2];
        return parseInt(shortVersion) * 100 * 1000 + parseInt(shortVersionMatcher[3]);
    }
    else if (version.indexOf('-u') != -1) {
        var shortVersionMatcher = /[0-9]*\.[0-9]\.[0-9]+/.exec(version);
        var shortVersion = shortVersionMatcher[0].replace(/\./g, '');
        var updateVersionMatcher = /-u([0-9]*)/.exec(version);
        var updateVersion = updateVersionMatcher[1];
        return parseInt(shortVersion) * 1000 + parseInt(updateVersion);
    }
    else if (version.indexOf('.q') != -1) {
        var shortVersionMatcher = /([0-9][0-9][0-9][0-9])\.q([0-9])\.([0-9]*)/.exec(version);
        var shortVersion = shortVersionMatcher[1] + shortVersionMatcher[2];
        var updateVersion = shortVersionMatcher[3];
        return 8000000 + parseInt(shortVersion) * 100 + parseInt(updateVersion);
    }
    else {
        return 0;
    }
}
/**
 * Comparison function that uses getLiferayVersion to compute versions,
 * and then sorts in alphabetical order for equivalent versions (thus,
 * we get private branches sorted after the equivalent public branch).
 */
function compareLiferayVersions(a, b) {
    var aValue = getLiferayVersion((a.textContent || '').trim());
    var bValue = getLiferayVersion((b.textContent || '').trim());
    if (aValue != bValue) {
        return aValue - bValue;
    }
    return a > b ? 1 : a < b ? -1 : 0;
}
/**
 * Formats a 4-digit version suffix (e.g. "7010") to its semantic version
 * counterpart (e.g. "7.0.10").
 */
function formatSuffixVersion(suffix) {
    var first = parseInt(suffix.charAt(0));
    var second = parseInt(suffix.charAt(1));
    var lastTwo = parseInt(suffix.substring(2));
    if ((first == 7) && (second <= 3)) {
        return first + '.' + second + '.10';
    }
    return first + '.' + second + '.' + lastTwo;
}
/**
 * Returns the corresponding option group label for a given version string.
 * Supports quarterly releases, 6.1, 6.2, 7.4.13, suffix-based fix packs,
 * and suffix-based marketplace releases.
 */
function getOptionGroup(optionText) {
    if (optionText === '') {
        return null;
    }
    // Quarterly Release
    var qMatcher = /([0-9]{4})\.q([0-9]+)/.exec(optionText);
    if (qMatcher) {
        return qMatcher[0];
    }
    // Marketplace
    if (optionText.indexOf('marketplace-') === 0) {
        var suffixMatcher = /-([0-9]{4})(?:-private)?$/.exec(optionText);
        if (suffixMatcher) {
            return formatSuffixVersion(suffixMatcher[1]) + ' Marketplace';
        }
        return 'Marketplace';
    }
    // Fix Pack
    if (optionText.indexOf('fix-pack-') === 0) {
        var suffixMatcher = /-([0-9]{4})(?:-private)?$/.exec(optionText);
        if (suffixMatcher) {
            return formatSuffixVersion(suffixMatcher[1]);
        }
        return 'Fix Pack';
    }
    // 6.x
    if (optionText.indexOf('6.1') === 0) {
        return '6.1';
    }
    if (optionText.indexOf('6.2') === 0) {
        return '6.2';
    }
    // 7.4
    if (optionText.indexOf('7.4') !== -1) {
        return '7.4.13';
    }
    return null;
}
/**
 * Groups and sorts select options under <optgroup> elements, sorting all
 * options/optgroups appropriately, and updating the select's DOM structure.
 * The select keeps its selected option, since removing the options makes
 * the browser select the first option that is added back.
 */
function groupAndSortOptions(select) {
    var selectedIndex = select.selectedIndex;
    var selectedOption = (selectedIndex == -1) ? null : select.options[selectedIndex];
    var options = Array.from(select.options);
    options.sort(compareLiferayVersions);
    select.innerHTML = '';
    var optgroupsMap = {};
    for (var i = 0; i < options.length; i++) {
        var option = options[i];
        var optionText = (option.textContent || '').trim();
        var optionGroup = getOptionGroup(optionText);
        if (optionGroup) {
            var optgroup = optgroupsMap[optionGroup];
            if (!optgroup) {
                optgroup = document.createElement('optgroup');
                optgroup.setAttribute('label', optionGroup);
                optgroupsMap[optionGroup] = optgroup;
                select.appendChild(optgroup);
            }
            optgroup.appendChild(option);
        }
        else {
            select.appendChild(option);
        }
    }
    if (selectedOption) {
        selectedOption.selected = true;
    }
    else {
        select.selectedIndex = -1;
    }
}
/**
 * Places the project versions in numeric order rather than alphabetical
 * order, to make it easier to find the latest baseline.
 */
function updateProjectVersionOrder() {
    var projectVersionSelect = querySelector('patcherProjectVersionId');
    if (!projectVersionSelect) {
        return;
    }
    groupAndSortOptions(projectVersionSelect);
    var event = document.createEvent('HTMLEvents');
    event.initEvent('change', false, true);
    projectVersionSelect.dispatchEvent(event);
}
/**
 * Some pages have their own project version filter select (used to
 * filter the list of fixes/builds via advanced search) that isn't
 * created by addProjectVersionFilter, so it never gets sorted by
 * updateProjectVersionOrder, or given a text filter input. There can be
 * more than one element sharing this name, since addProjectVersionFilter
 * clones it without renaming the clone, so every matching select is
 * sorted and given a filter input here.
 */
function sortProjectVersionIdFilterSelects() {
    var elements = document.getElementsByName(ns + 'patcherProjectVersionIdFilter');
    for (var i = 0; i < elements.length; i++) {
        var select = elements[i];
        groupAndSortOptions(select);
        addProjectVersionFilterInput(select);
    }
}
/**
 * Returns the option that should be auto-selected in the product version
 * select for the given Liferay version.
 */
function getDefaultProductVersionOption(productVersionSelect, liferayVersion) {
    return productVersionSelect.querySelector('option[data-liferay-version="' + liferayVersion + '"]');
}
/**
 * Updates the product version select based on the value of the Liferay
 * version select.
 */
function updateProductVersionSelect() {
    var productVersionSelect = querySelector('patcherProductVersionId');
    var liferayVersion = getSelectedValue('liferayVersion');
    productVersionSelect.setAttribute('data-liferay-version', liferayVersion);
    if (productVersionSelect.selectedIndex != -1) {
        var selectedOption = productVersionSelect.options[productVersionSelect.selectedIndex];
        var selectedOptionText = selectedOption.textContent || '';
        if (selectedOption.getAttribute('data-liferay-version') == liferayVersion) {
            if (isDefaultProductVersionText(liferayVersion, selectedOptionText)) {
                setTimeout(updateProjectVersionOrder, 500);
            }
            return;
        }
    }
    var option = getDefaultProductVersionOption(productVersionSelect, liferayVersion);
    if (option) {
        option.selected = true;
        unsafeWindow._1_WAR_osbpatcherportlet_productVersionOnChange(option.value);
        setTimeout(updateProjectVersionOrder, 500);
    }
}
/**
 * Selects anything that was specified in the query string.
 */
function updateFromQueryString() {
    var liferayVersionSelect = querySelector('liferayVersion');
    if (!liferayVersionSelect) {
        return;
    }
    var productVersionSelect = querySelector('patcherProductVersionId');
    if (productVersionSelect) {
        var re = new RegExp(ns + 'patcherProductVersionId=(\\d+)');
        var match = re.exec(document.location.search);
        if (match) {
            var patcherProductVersionId = match[1];
            var option = productVersionSelect.querySelector('option[value="' + patcherProductVersionId + '"]');
            if (option) {
                var liferayVersion = option.getAttribute('data-liferay-version');
                option = liferayVersionSelect.querySelector('option[value="' + liferayVersion + '"]');
                if (option) {
                    option.selected = true;
                    updateProductVersionSelect();
                }
            }
        }
    }
    var projectVersionSelect = querySelector('patcherProjectVersionId');
    if (projectVersionSelect) {
        re = new RegExp(ns + 'patcherProjectVersionId=(\\d+)');
        match = re.exec(document.location.search);
        if (match) {
            var patcherProjectVersionId = match[1];
            var option = projectVersionSelect.querySelector('option[value="' + patcherProjectVersionId + '"]');
            if (option) {
                option.selected = true;
            }
            else {
                setTimeout(updateFromQueryString, 500);
            }
        }
    }
    var autoFixCheckbox = querySelector('autoFixCheckbox');
    for (var inputName of ['committish', 'gitRemoteURL']) {
        var input = querySelector(inputName);
        if (!input) {
            continue;
        }
        re = new RegExp(ns + inputName + '=([^&]+)');
        match = re.exec(document.location.search);
        if (!match) {
            continue;
        }
        if (autoFixCheckbox && autoFixCheckbox.checked) {
            autoFixCheckbox.click();
        }
        input.value = match[1];
    }
}
/**
 * Gives the blank option of the given select the text All, so that the
 * select (and the text input of a project version filter select, see
 * getProjectVersionTexts) says what the blank option means.
 */
function labelBlankOption(select) {
    if (!select) {
        return;
    }
    var option = Array.from(select.options).find(function (option) {
        return option.value == '';
    });
    if (option && !(option.textContent || '').trim()) {
        option.textContent = 'All';
    }
}
/**
 * Turns the search toggle of a list (the keywords input with the popover
 * of the advanced search, for example the fixes list or the builds list of
 * an account) into a search with two modes:
 *
 * - The advanced search, the default, shows the fields that people
 *   usually search with in a row in the page: the account fields (fields
 *   whose name has account in it), the name (Content for fixes), the
 *   project version and the patcher status, with a Search button. The
 *   other fields of the advanced search (for example Fix ID, Type, Match
 *   All or Any, Hide Old Fix Versions) are under More options, which is
 *   closed at the start.
 * - The basic search is the keywords input of the portlet, without the
 *   advanced search.
 *
 * A link switches between the two. A page starts in the advanced search,
 * except a page that a basic search loaded (keywords without an advanced
 * search in the URL), which starts in the basic search. The
 * fields stay the fields of the form of the portlet, and the fields of
 * the mode that is not shown are disabled, so that the form only submits
 * the fields of the mode that is shown, the same as the popover does.
 * Returns whether the toggle has the two modes.
 */
function enhanceSearchToggle(toggle) {
    if (toggle.querySelector('.patcher-search-panel')) {
        return true;
    }
    var simple = toggle.querySelector('[id$="searchsimple"]');
    var advanced = toggle.querySelector('.taglib-search-toggle-advanced');
    var body = advanced ? advanced.querySelector('[id$="advancedBodyNode"]') : null;
    var advancedSearchInput = advanced ? advanced.querySelector('input[name="' + ns + 'advancedSearch"]') : null;
    var keywordsInput = simple ? simple.querySelector('input[name="' + ns + 'keywords"]') : null;
    if (!simple || !advanced || !body || !advancedSearchInput || !keywordsInput) {
        return false;
    }
    var groups = Array.from(body.querySelectorAll('.control-group'));
    var findGroup = function (names) {
        return groups.find(function (group) {
            return names.some(function (name) {
                return !!group.querySelector('[name="' + ns + name + '"]');
            });
        });
    };
    // The account fields (for example the account code of the builds list of
    // an account) come first, before the name.
    var accountGroups = groups.filter(function (group) {
        return Array.from(group.querySelectorAll('input, select')).some(function (field) {
            var element = field;
            return (element.type != 'hidden') && /account/i.test(element.name.replace(ns, ''));
        });
    });
    var nameGroup = findGroup(['patcherFixName', 'patcherBuildName']);
    var primaryGroups = accountGroups.concat([nameGroup, findGroup(['patcherProjectVersionIdFilter']), findGroup(['statusFilter'])].filter(function (group) {
        return !!group && (accountGroups.indexOf(group) == -1);
    }));
    if (primaryGroups.length == 0) {
        return false;
    }
    var secondaryGroups = groups.filter(function (group) {
        return primaryGroups.indexOf(group) == -1;
    });
    ['patcherProjectVersionIdFilter', 'statusFilter', 'typeFilter'].forEach(function (name) {
        labelBlankOption(body.querySelector('select[name="' + ns + name + '"]'));
    });
    // The Match select has its label in the text around it.
    var andOperatorGroup = findGroup(['andOperator']);
    if (andOperatorGroup && !andOperatorGroup.querySelector('label')) {
        var andOperatorLabel = document.createElement('label');
        andOperatorLabel.className = 'control-label';
        andOperatorLabel.htmlFor = ns + 'andOperator';
        andOperatorLabel.textContent = 'Match';
        andOperatorGroup.insertBefore(andOperatorLabel, andOperatorGroup.firstChild);
    }
    // The panel of the advanced search.
    var panel = document.createElement('div');
    panel.className = 'patcher-search-panel';
    primaryGroups.forEach(function (group) {
        panel.appendChild(group);
    });
    var actions = document.createElement('div');
    actions.className = 'patcher-search-actions';
    panel.appendChild(actions);
    var searchButton = document.createElement('button');
    searchButton.className = 'btn btn-primary';
    searchButton.type = 'submit';
    searchButton.textContent = 'Search';
    actions.appendChild(searchButton);
    var secondary = document.createElement('div');
    secondary.className = 'patcher-search-secondary';
    secondaryGroups.forEach(function (group) {
        secondary.appendChild(group);
    });
    var createLink = function (text) {
        var link = document.createElement('a');
        link.href = '#';
        link.setAttribute('role', 'button');
        link.className = 'patcher-search-link';
        link.textContent = text;
        return link;
    };
    var moreLink = createLink('More options');
    var setSecondaryShown = function (isShown) {
        secondary.style.display = isShown ? '' : 'none';
        moreLink.textContent = isShown ? 'Fewer options' : 'More options';
        moreLink.setAttribute('aria-expanded', String(isShown));
    };
    if (secondaryGroups.length > 0) {
        actions.appendChild(moreLink);
        panel.appendChild(secondary);
        moreLink.addEventListener('click', function (event) {
            event.preventDefault();
            setSecondaryShown(secondary.style.display == 'none');
        });
    }
    var basicLink = createLink('Basic search');
    actions.appendChild(basicLink);
    toggle.insertBefore(panel, advanced);
    // The popover of the portlet is no longer used: its fields are in the
    // panel, and the keywords input gets a link to the panel instead.
    advanced.style.display = 'none';
    var toggleAdvanced = simple.querySelector('[id$="toggleAdvanced"]');
    if (toggleAdvanced) {
        toggleAdvanced.style.display = 'none';
    }
    // The link goes after the keywords input and its button, outside of
    // their input-append, which has a font size of zero in the styles of
    // the portlet, so that a link in it would not show.
    var advancedLink = createLink('Advanced search');
    advancedLink.classList.add('patcher-search-advanced-link');
    simple.parentElement.insertBefore(advancedLink, simple.nextSibling);
    // The arrow keys in the keywords input open the popover, which would
    // also turn the basic search into an advanced search.
    document.addEventListener('keydown', function (event) {
        if ((event.target == keywordsInput) && ((event.key == 'ArrowUp') || (event.key == 'ArrowDown'))) {
            event.stopImmediatePropagation();
        }
    }, true);
    setSecondaryShown(false);
    var nameField = nameGroup ? nameGroup.querySelector('input[type="text"]') : null;
    var setMode = function (mode) {
        var isAdvanced = mode == 'advanced';
        // The text moves to the field of the other mode, if that one is empty.
        if (nameField && isAdvanced && !nameField.value.trim() && keywordsInput.value.trim()) {
            nameField.value = keywordsInput.value.trim();
        }
        else if (nameField && !isAdvanced && !keywordsInput.value.trim() && nameField.value.trim()) {
            keywordsInput.value = nameField.value.trim();
        }
        panel.style.display = isAdvanced ? '' : 'none';
        simple.style.display = isAdvanced ? 'none' : '';
        advancedLink.style.display = isAdvanced ? 'none' : '';
        keywordsInput.disabled = isAdvanced;
        advancedSearchInput.value = String(isAdvanced);
        Array.from(panel.querySelectorAll('input, select, textarea')).forEach(function (field) {
            field.disabled = !isAdvanced;
        });
    };
    basicLink.addEventListener('click', function (event) {
        event.preventDefault();
        setMode('basic');
        keywordsInput.focus();
    });
    advancedLink.addEventListener('click', function (event) {
        event.preventDefault();
        setMode('advanced');
        if (nameField) {
            nameField.focus();
        }
    });
    var params = getPageParameters();
    var isBasicSearchPage = (params.get(ns + 'advancedSearch') == 'false') && !!(params.get(ns + 'keywords') || '').trim();
    setMode(isBasicSearchPage ? 'basic' : 'advanced');
    // The text input of the project version filter select (see
    // addProjectVersionFilterInput) is added after the panel, so it gets
    // the state of the mode when it is added.
    new MutationObserver(function () {
        var isAdvanced = panel.style.display != 'none';
        Array.from(panel.querySelectorAll('input, select, textarea')).forEach(function (field) {
            if (field.disabled == isAdvanced) {
                field.disabled = !isAdvanced;
            }
        });
    }).observe(panel, { childList: true, subtree: true });
    return true;
}
/**
 * Adds the two search modes (see enhanceSearchToggle) to the search
 * toggles of the page. Returns whether any search toggle has them.
 */
function enhanceSearchToggles() {
    var isEnhanced = false;
    Array.from(document.querySelectorAll('.taglib-search-toggle')).forEach(function (toggle) {
        if (enhanceSearchToggle(toggle)) {
            isEnhanced = true;
        }
    });
    return isEnhanced;
}
function getBuildFix(accumulator, row) {
    var cells = row.cells;
    var fixName = cells[2].innerText.trim();
    var fixVersion = cells[3].innerText.trim();
    accumulator.set(fixName, fixVersion);
    return accumulator;
}
function processBuildFixes(xhr) {
    // https://stackoverflow.com/questions/20583396/queryselectorall-to-html-from-another-page
    var container = document.implementation.createHTMLDocument().documentElement;
    container.innerHTML = xhr.responseText;
    var prefixFixRows = Array.from(container.querySelectorAll('table tbody tr')).filter(row => !row.classList.contains('lfr-template'));
    var previousFixes = prefixFixRows.reduce(getBuildFix, new Map());
    var headerRow = document.querySelector('table thead tr');
    var headerCell = document.createElement('th');
    headerCell.textContent = 'Previous';
    headerRow.cells[3].innerText = 'Current';
    headerRow.cells[3].after(headerCell);
    var tbody = document.querySelector('table tbody');
    var currentFixRows = Array.from(tbody.querySelectorAll('tr')).filter(row => !row.classList.contains('lfr-template'));
    for (var i = 0; i < currentFixRows.length; i++) {
        var row = currentFixRows[i];
        var fixName = row.cells[2].innerText.trim();
        var currentFixVersion = row.cells[3].innerText.trim();
        var previousFixVersion = previousFixes.get(fixName) || '';
        previousFixes.delete(fixName);
        var dataCell = document.createElement('td');
        dataCell.innerText = previousFixVersion;
        row.cells[3].after(dataCell);
        if (currentFixVersion == previousFixVersion) {
            row.cells[3].style.color = '#ccc';
            row.cells[4].style.color = '#ccc';
        }
    }
    previousFixes.forEach(function (value, key, map) {
        var newRow = document.createElement('tr');
        newRow.appendChild(document.createElement('td'));
        newRow.appendChild(document.createElement('td'));
        var fixNameCell = document.createElement('td');
        fixNameCell.innerHTML = key.split(',').map(getTicketLink.bind(null, '')).join(', ');
        newRow.appendChild(fixNameCell);
        newRow.appendChild(document.createElement('td'));
        var fixVersionCell = document.createElement('td');
        fixVersionCell.innerText = value;
        newRow.appendChild(fixVersionCell);
        newRow.appendChild(document.createElement('td'));
        newRow.appendChild(document.createElement('td'));
        newRow.appendChild(document.createElement('td'));
        newRow.appendChild(document.createElement('td'));
        newRow.appendChild(document.createElement('td'));
        tbody.appendChild(newRow);
    });
}
function compareBuildFixes() {
    if (document.location.pathname.indexOf('/builds/') == -1) {
        return;
    }
    var queryString = document.location.search || '';
    if (document.location.pathname.indexOf('/fixes') != -1) {
        if (queryString.indexOf('?compareTo=') == 0) {
            var xhr = new XMLHttpRequest();
            xhr.open('GET', '/group/guest/patching/-/osb_patcher/builds/' + queryString.substring(11) + '/fixes');
            xhr.onload = processBuildFixes.bind(null, xhr);
            xhr.setRequestHeader('Cache-Control', 'no-cache, no-store, max-age=0');
            xhr.setRequestHeader('Pragma', 'no-cache');
            xhr.send(null);
        }
    }
    else {
        var currentBuildRow = document.querySelector('#_1_WAR_osbpatcherportlet_patcherBuildsSearchContainer tr.selected');
        if (!currentBuildRow) {
            return;
        }
        var previousBuildRow = currentBuildRow.nextElementSibling;
        if (!previousBuildRow.classList.contains('lfr-template')) {
            var previousBuildId = (previousBuildRow.cells[0].textContent || '').trim();
            var buttons = document.querySelectorAll('button');
            for (var i = 0; i < buttons.length; i++) {
                var button = buttons[i];
                if ((button.textContent || '').trim() == 'View Fixes') {
                    button.onclick = window.open.bind(null, document.location.pathname + '/fixes?compareTo=' + previousBuildId, '_blank');
                }
            }
        }
    }
}
/**
 * Returns the HTML for a build link. If it links to the current page, then just return
 * regular text.
 */
function getBuildLinkHTML(build) {
    var currentURL = document.location.protocol + '//' + document.location.host + document.location.pathname;
    return (currentURL == build.buildLink) ? build.branchType : '<a href="' + build.buildLink + '">' + build.branchType + '</a>';
}
/**
 * Processes a single child build and generates the HTML for its git hash compare link.
 */
function getChildBuildHash(mergeCompareLink, build) {
    var baseTag = build.branchName;
    if (baseTag.indexOf('6.2') == 0) {
        var fixPack = getFixPack();
        baseTag = fixPack.tag;
    }
    var compareLink = 'https://github.com/liferay/liferay-portal-ee/compare/' + baseTag + '...fix-pack-fix-' + build.patcherFixId;
    var extraHTML = (compareLink == mergeCompareLink) ? ' (build tag)' : '';
    return '<tr><th class="branch-type">' + getBuildLinkHTML(build) + '</th><td><a href="' + compareLink + '" target="_blank">fix-pack-fix-' + build.patcherFixId + '</a>' + extraHTML + '</td></tr>';
}
/**
 * Processes a single child build and generates the HTML for its fixes.
 */
function replaceGitHashes(childBuildsMetadata) {
    var gitHashLabel = document.querySelector('label[for="' + ns + 'git-hash"]');
    if (!gitHashLabel) {
        return;
    }
    var gitHashLabelParentElement = gitHashLabel.parentElement;
    var oldNode = gitHashLabelParentElement.querySelector('a');
    var mergeCompareLink = oldNode.href;
    var patcherFixIds = {};
    var patcherFixIdCount = 0;
    var joinFunction = function (build, obj) {
        build.patcherFixId = obj.data.patcherFixId;
        if (++patcherFixIdCount != childBuildsMetadata.length) {
            return;
        }
        var tableRows = childBuildsMetadata.map(getChildBuildHash.bind(null, mergeCompareLink));
        replaceNode(oldNode, '<table class="table table-bordered table-hover"><tbody class="table-data">' + tableRows.join('') + '</tbody></table>');
    };
    for (var i = 0; i < childBuildsMetadata.length; i++) {
        var childBuildFunction = joinFunction.bind(null, childBuildsMetadata[i]);
        if (exportFunction) {
            childBuildFunction = exportFunction(childBuildFunction, unsafeWindow);
        }
        var childBuildArguments = { id: childBuildsMetadata[i].buildId };
        if (cloneInto) {
            childBuildArguments = cloneInto(childBuildArguments, unsafeWindow);
        }
        Liferay.Service('/osb-patcher-portlet.builds/view', childBuildArguments, childBuildFunction);
    }
}
/**
 * Parses the row for any build metadata
 */
function getBuildMetadata(row) {
    var buildId = (row.cells[0].textContent || '').trim();
    var buildLink = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/builds/' + buildId;
    var branchName = (row.cells[3].textContent || '').trim();
    var branchType = branchName.indexOf('-private') != -1 ? 'private' : 'public';
    var fixesText = row.cells[2].textContent || '';
    return {
        buildId: buildId,
        buildLink: buildLink,
        branchName: branchName,
        branchType: branchType,
        fixes: fixesText.split(',').map(x => x.trim()).sort(compareTicket),
        fixesHTML: getTicketLinks(fixesText, ''),
        patcherFixId: null
    };
}
/**
 * Translates a Patcher project version name into the name that the LSV
 * checker uses for the same release. Quarterly releases (2025.q1.10) and
 * 7.4 updates (7.4.13-ga1, 7.4.13-u112) already use the same name. Returns null for
 * any name whose LSV checker release is not known for certain (such as
 * 6.2.10, whose patch level comes from its fix pack, or DXP 7.4 EP2).
 *
 *   fix-pack-base-7310     -> 7.3.10-ga1
 *   fix-pack-de-25-7010    -> 7.0.10-de25
 *   fix-pack-dxp-12-7110   -> 7.1.10-fp12 (also 7.2)
 *   fix-pack-dxp-12-7310   -> 7.3.10-u12
 *   6.2.10 SP13            -> 6.2.10-sp13
 */
function getLsvCheckerRelease(projectVersionName) {
    // The LSV checker names releases without the -private suffix that
    // some Patcher project versions have.
    var name = projectVersionName.trim().replace(/-private$/, '');
    // Patcher's four digit version code (7310) -> 7.3.10
    var getVersion = function (code) {
        return code.charAt(0) + '.' + code.charAt(1) + '.' + code.substring(2);
    };
    if (/^\d{4}\.q[1-4]\.\d+$/.test(name) || /^7\.4\.13-(ga1|u\d+)$/.test(name)) {
        return name;
    }
    var match = /^fix-pack-base-(7010|7110|7210|7310|7413)$/.exec(name);
    if (match) {
        return getVersion(match[1]) + '-ga1';
    }
    match = /^fix-pack-de-(\d+)-(7010)$/.exec(name);
    if (match) {
        return getVersion(match[2]) + '-de' + match[1];
    }
    match = /^fix-pack-dxp-(\d+)-(7110|7210|7310)$/.exec(name);
    if (match) {
        // DXP 7.3 releases after the first few fix packs were called updates,
        // and the LSV checker names all of them as updates.
        return getVersion(match[2]) + ((match[2] == '7310') ? '-u' : '-fp') + match[1];
    }
    match = /^(6\.\d\.\d+) SP(\d+)$/i.exec(name);
    if (match) {
        return match[1] + '-sp' + match[2];
    }
    return null;
}
/**
 * Returns a table row with a link to the LSV checker, which lists the
 * security vulnerabilities that remain in the given release once the
 * given tickets are applied as a hotfix. Returns an empty string when the
 * LSV checker release for the build's project version is not known.
 */
function getSecurityCheckRowHTML(build, colspan) {
    var release = getLsvCheckerRelease(build.branchName);
    if (!release) {
        return '';
    }
    var lsvCheckerURL = 'https://script.google.com/a/macros/liferay.com/s/AKfycbxJ_tTdLU6ixSqFcSu_CautaJYf1FppWa1wtyw-UVyhmpyUFqQopnd8HV-ijtZ_06czIg/exec' +
        '?releases=' + encodeURIComponent(release) +
        '&hotfix=' + encodeURIComponent(build.fixes.join(',')) +
        '&dashboard=lsv_checker&folder=1NifZkK76EzPqXA-sPSrqiolsK64IdkQ1';
    return '<tr><td colspan="' + colspan + '"><a href="' + lsvCheckerURL + '" target="_blank">check what security vulnerabilities remain unaddressed with this hotfix</a></td></tr>';
}
/**
 * Processes the child build text.
 */
function processChildBuilds(xhr, oldFixesNode, extraRowsHTML) {
    // https://stackoverflow.com/questions/20583396/queryselectorall-to-html-from-another-page
    var container = document.implementation.createHTMLDocument().documentElement;
    container.innerHTML = xhr.responseText;
    var rows = Array.from(container.querySelectorAll('table tbody tr')).filter(row => !row.classList.contains('lfr-template'));
    var childBuildsMetadata = rows.map(getBuildMetadata);
    var childBuildFixesHTML = childBuildsMetadata.map(build => '<tr><th class="branch-type">' + getBuildLinkHTML(build) + '</th><td>' + build.fixesHTML + '</td><td></td></tr>');
    replaceNode(oldFixesNode, '<table class="table table-bordered table-hover"><tbody class="table-data">' + childBuildFixesHTML.join('') + extraRowsHTML + '</tbody></table>');
    replaceGitHashes(childBuildsMetadata);
}
function replaceBuild() {
    if (document.location.pathname.indexOf('/builds/') == -1) {
        return;
    }
    var buildNode = querySelector('patcherBuildName');
    if (!buildNode || !buildNode.readOnly) {
        return;
    }
    var fixes = new Set(buildNode.innerHTML.split(',').map(x => x.trim()));
    var childBuildsButton = Array.from(document.querySelectorAll('button')).filter(x => (x.textContent || '').trim() == 'View Child Builds');
    var buildId = document.location.pathname.substring(document.location.pathname.lastIndexOf('/') + 1);
    var buildLink = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/builds/' + buildId;
    var projectVersionSelect = querySelector('patcherProjectVersionId');
    var branchName = (projectVersionSelect.options[projectVersionSelect.selectedIndex].textContent || '').trim();
    var branchType = branchName.indexOf('-private') != -1 ? 'private' : 'public';
    var fixesText = buildNode.innerHTML;
    var build = {
        buildId: buildId,
        buildLink: buildLink,
        branchName: branchName,
        branchType: branchType,
        fixes: fixesText.split(',').map(x => x.trim()).sort(compareTicket),
        fixesHTML: getTicketLinks(fixesText, ''),
        patcherFixId: null
    };
    var childBuildFixesHTML = '<tr><th class="branch-type">' + getBuildLinkHTML(build) + '</th><td>' + build.fixesHTML + "</td></tr>";
    var fixedInLaterVersionsHTML = '';
    if (branchName.indexOf(".q") != -1) {
        var bulkSearchURL = getBulkSearchURL(build.fixes, branchName);
        fixedInLaterVersionsHTML = "<tr><td colspan=\"2\"><a href=\"" + bulkSearchURL + "\" target=\"_blank\">check if fixed in newer patch level of this quarterly release</a></td></tr>";
    }
    var securityCheckHTML = getSecurityCheckRowHTML(build, 2);
    if (childBuildsButton.length == 0) {
        replaceNode(buildNode, '<table class="table table-bordered table-hover"><tbody class="table-data">' + childBuildFixesHTML + fixedInLaterVersionsHTML + securityCheckHTML + '</tbody></table>');
        replaceGitHashes([build]);
    }
    else {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', document.location.pathname + '/childBuilds');
        xhr.onload = processChildBuilds.bind(null, xhr, buildNode, getSecurityCheckRowHTML(build, 3));
        xhr.setRequestHeader('Cache-Control', 'no-cache, no-store, max-age=0');
        xhr.setRequestHeader('Pragma', 'no-cache');
        xhr.send(null);
    }
    var originalBuildNode = querySelector('patcherBuildOriginalName');
    if (originalBuildNode) {
        var excludedFixes = originalBuildNode.innerHTML.split(',').map(x => x.trim()).filter(x => !fixes.has(x));
        var excludedHTML = excludedFixes.sort(compareTicket).map(getTicketLink.bind(null, 'included-in-baseline')).join(', ');
        var excludedFixesHTML = '<tr><th class="branch-type">excluded</th><td>' + excludedHTML + '</td></tr>';
        replaceNode(originalBuildNode, '<table class="table table-bordered table-hover"><tbody class="table-data">' + childBuildFixesHTML + excludedFixesHTML + fixedInLaterVersionsHTML + securityCheckHTML + '</tbody></table>');
    }
}
/**
 * Replaces the list of fixes with a list of JIRA links.
 */
function replaceFixes() {
    var oldNode = querySelector('patcherFixName');
    if (!oldNode || !oldNode.readOnly) {
        return;
    }
    replaceNode(oldNode, oldNode.innerHTML.split(',').map(getTicketLink.bind(null, '')).join(', '));
}
function updateCompactContainer(compactContainer, controlGroup) {
    var labelElement = controlGroup.querySelector('label');
    var label = (labelElement.textContent || '').trim();
    var textarea = controlGroup.querySelector('textarea');
    var ticketCount = 0;
    if (textarea && textarea.value) {
        ticketCount = textarea.value.split(',').length;
    }
    var text = label.substring(0, label.indexOf(' Ticket Suggestions'));
    var tableRow = document.createElement('tr');
    tableRow.setAttribute('data-suggestion-type', text);
    compactContainer.appendChild(tableRow);
    var tableHeader = document.createElement('th');
    tableHeader.textContent = text;
    tableRow.appendChild(tableHeader);
    var tableCell = document.createElement('td');
    tableCell.textContent = ticketCount + ((ticketCount == 1) ? ' ticket' : ' tickets');
    tableRow.appendChild(tableCell);
}
/**
 * Puts the label of each flex form row in a column of its own, and each
 * field of the row on a line of its own. Without this, the selects and
 * the inputs that this script adds next to a field make the row too wide.
 */
function layoutFormRows() {
    var rows = document.querySelectorAll('#p_p_id' + ns + ' .control-group');
    for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        if (row.classList.contains('patcher-form-row') || (getComputedStyle(row).display != 'flex')) {
            continue;
        }
        var label = Array.from(row.children).find(function (child) {
            return (child.tagName.toLowerCase() == 'label') || child.classList.contains('control-label');
        });
        if (!label) {
            continue;
        }
        label.classList.add('patcher-form-label');
        row.classList.add('patcher-form-row');
    }
}
/**
 * Returns whether the given element, or any of its ancestors up to (but
 * not including) the given container, is hidden with display: none.
 */
function isHiddenWithin(element, container) {
    for (var node = element; node && node != container; node = node.parentElement) {
        if (getComputedStyle(node).display == 'none') {
            return true;
        }
    }
    return false;
}
function rearrangeColumns() {
    if (document.location.pathname.indexOf('/-/osb_patcher/builds/') == -1) {
        return;
    }
    var accountElement = querySelector('patcherBuildAccountEntryCode');
    if (!accountElement) {
        var accountLabelElement = document.querySelector('label[for="' + ns + 'account-code"], label[for="' + ns + 'account"]');
        if (accountLabelElement) {
            accountElement = accountLabelElement.nextElementSibling;
        }
    }
    if (!accountElement) {
        return;
    }
    var accountParentElement = accountElement.parentElement;
    var accountGrandParentElement = accountParentElement.parentElement;
    var columns = document.querySelectorAll('.column');
    if (columns.length < 2) {
        return;
    }
    var controlGroups = columns[1].querySelectorAll('.control-group');
    for (var j = 0; j < controlGroups.length; j++) {
        accountGrandParentElement.insertBefore(controlGroups[j], accountParentElement);
    }
    var tableContainer = document.createElement('span');
    tableContainer.setAttribute('id', 'ticket-suggestions');
    tableContainer.classList.add('compact');
    var compactContainer = document.createElement('table');
    compactContainer.classList.add('compact', 'table', 'table-bordered', 'table-hover');
    tableContainer.appendChild(compactContainer);
    var controlGroup = getFixesFromPreviousBuilds();
    tableContainer.appendChild(controlGroup);
    updateCompactContainer(compactContainer, controlGroup);
    for (var i = 2; i < columns.length; i++) {
        controlGroups = columns[i].querySelectorAll('.control-group');
        for (var j = 0; j < controlGroups.length; j++) {
            controlGroup = controlGroups[j];
            // Patcher renders some suggestion fields (such as security and
            // regression) inside a hidden wrapper. Moving them out of that
            // wrapper would reveal them, so leave them to be removed along
            // with the column.
            if (isHiddenWithin(controlGroup, columns[i])) {
                continue;
            }
            controlGroup.classList.add('verbose');
            tableContainer.appendChild(controlGroup);
            updateCompactContainer(compactContainer, controlGroup);
        }
    }
    for (var i = 2; i < columns.length; i++) {
        columns[i].remove();
    }
    var container = document.createElement('div');
    container.classList.add('control-group', 'input-text-wrapper');
    var labelElement = document.createElement('label');
    labelElement.classList.add('control-label');
    labelElement.textContent = 'Ticket Suggestions';
    container.appendChild(labelElement);
    container.appendChild(tableContainer);
    var showDetails = document.createElement('div');
    showDetails.classList.add('show-details');
    tableContainer.appendChild(showDetails);
    var showLink = document.createElement('a');
    showLink.textContent = '(show details)';
    showLink.classList.add('compact');
    showLink.onclick = function () {
        var cl = tableContainer.classList;
        cl.remove('compact');
        cl.add('verbose');
        return false;
    };
    showDetails.appendChild(showLink);
    var hideLink = document.createElement('a');
    hideLink.textContent = '(hide details)';
    hideLink.classList.add('verbose');
    hideLink.onclick = function () {
        var cl = tableContainer.classList;
        cl.add('compact');
        cl.remove('verbose');
        return false;
    };
    showDetails.appendChild(hideLink);
    accountGrandParentElement.insertBefore(container, accountParentElement);
}
/**
 * Replaces the "Download" link with the name of the hotfix you're downloading
 */
function replaceHotfixLink(target) {
    var labelNode = document.querySelector('label[for="' + ns + target + '"]');
    if (!labelNode) {
        return;
    }
    var containerNode = labelNode.parentElement;
    if (!containerNode) {
        return;
    }
    var anchor = containerNode.querySelector('a');
    if (!anchor || !anchor.textContent) {
        return;
    }
    var href = anchor.getAttribute('href');
    anchor.textContent = href.substring(href.lastIndexOf('/') + 1);
}
/**
 * Replaces a ticket name with a link to LESA or Help Center.
 */
function replaceLesaLink(target) {
    var oldNode = querySelector(target);
    if (!oldNode) {
        return;
    }
    if (oldNode.readOnly) {
        var ticketHREF;
        var ticketId;
        var jiraSearchLinkHREF = null;
        if (oldNode.value.indexOf('https:') == 0) {
            ticketHREF = oldNode.value;
            ticketId = ticketHREF.substring(ticketHREF.lastIndexOf('/') + 1);
        }
        else if (isNaN(parseInt(oldNode.value))) {
            ticketHREF = 'https://liferay.atlassian.net/browse/' + oldNode.value;
            ticketId = oldNode.value;
            jiraSearchLinkHREF = ticketHREF;
        }
        else {
            ticketHREF = 'https://liferay-support.zendesk.com/agent/tickets/' + oldNode.value;
            ticketId = oldNode.value;
        }
        if (jiraSearchLinkHREF == null) {
            var query = `"Customer Ticket Permalink" = "${ticketHREF}" OR "Zendesk Ticket IDs" ~ ${ticketId} OR "Customer Ticket" = "${ticketId}" OR "Customer Ticket" = "${ticketHREF}"`;
            var encodedQuery = encodeURIComponent(query);
            jiraSearchLinkHREF = 'https://liferay.atlassian.net/issues/?jql=' + encodedQuery;
        }
        var newNode;
        if (ticketHREF == jiraSearchLinkHREF) {
            newNode = `${ticketId} | <a href="${jiraSearchLinkHREF}" target="_blank">JIRA ticket</a>`;
        }
        else if (ticketHREF.indexOf('https://web.liferay.com/') == 0) {
            newNode = `${ticketId} | <a href="${ticketHREF}" target="_blank">LESA ticket</a> | <a href="${jiraSearchLinkHREF}" target="_blank">JIRA tickets</a>`;
        }
        else {
            newNode = `${ticketId} | <a href="${ticketHREF}" target="_blank">zendesk ticket</a> | <a href="${jiraSearchLinkHREF}" target="_blank">JIRA tickets</a>`;
        }
        replaceNode(oldNode, newNode);
    }
}
function highlightAnalysisNeededBuilds() {
    var activeTab = document.querySelector('.tab.active');
    if (!activeTab) {
        return;
    }
    var tabs = Array.from(document.querySelectorAll('.tab > a'));
    for (var i = 0; i < tabs.length; i++) {
        if ('QA Builds' == (tabs[i].textContent || '').trim()) {
            tabs[i].href += '&_1_WAR_osbpatcherportlet_delta=200';
        }
    }
    if ('QA Builds' != (activeTab.textContent || '').trim()) {
        return;
    }
    var buildsTable = querySelector('patcherBuildsSearchContainer');
    if (!buildsTable) {
        return;
    }
    var headerRow = buildsTable.querySelectorAll('thead tr th');
    var statusIndex = -1;
    var versionIndex = -1;
    for (var i = 0; i < headerRow.length; i++) {
        if (headerRow[i].id.indexOf('qa-status') != -1) {
            statusIndex = i;
        }
        if (headerRow[i].id.indexOf('project-version') != -1) {
            versionIndex = i;
        }
    }
    var buildsTableBody = buildsTable.querySelector('tbody');
    var rows = buildsTableBody.querySelectorAll('tr');
    var detachedRows = [];
    for (var i = 0; i < rows.length; i++) {
        var cells = rows[i].querySelectorAll('td');
        var status = cells[statusIndex];
        var projectVersion = (cells[versionIndex].textContent || '').trim();
        var versionNumber = projectVersion.indexOf('6.2.10') != -1 ? '6210' : projectVersion.substring(projectVersion.lastIndexOf('-') + 1);
        rows[i].classList.add('version-' + versionNumber);
        if (status.textContent && status.textContent.indexOf('QA Analysis') != -1) {
            rows[i].classList.add('qa-analysis-needed');
        }
        else {
            rows[i].classList.add('qa-analysis-unneeded');
            rows[i].remove();
            detachedRows.push(rows[i]);
        }
    }
    for (var i = 0; i < detachedRows.length; i++) {
        buildsTableBody.appendChild(detachedRows[i]);
    }
}
function addEngineerComments() {
    var buildsRegEx = /\/-\/osb_patcher\/builds\/[0-9]+[^\/]*$/;
    if (!buildsRegEx.test(document.location.pathname)) {
        return;
    }
    var commentsURL = document.location.pathname + '/editCommentsField';
    var xhr1 = new XMLHttpRequest();
    xhr1.open('GET', commentsURL, false);
    xhr1.onload = function () {
        // https://stackoverflow.com/questions/20583396/queryselectorall-to-html-from-another-page
        var container1 = document.implementation.createHTMLDocument().documentElement;
        container1.innerHTML = xhr1.responseText;
        var newCommentsElement = document.createElement('div');
        newCommentsElement.classList.add('control-group', 'field-wrapper');
        var newLabelElement = document.createElement('label');
        newLabelElement.classList.add('control-label');
        newLabelElement.textContent = 'Engineer Comments';
        newCommentsElement.appendChild(newLabelElement);
        var commentsElement = container1.querySelector('#_1_WAR_osbpatcherportlet_comments');
        newCommentsElement.appendChild(document.createTextNode(commentsElement.value || '(none)'));
        var statusLabelElement = document.querySelector('label[for="_1_WAR_osbpatcherportlet_status"]');
        var statusElement = statusLabelElement.parentElement;
        statusElement.after(newCommentsElement);
    };
    xhr1.setRequestHeader('Cache-Control', 'no-cache, no-store, max-age=0');
    xhr1.setRequestHeader('Pragma', 'no-cache');
    xhr1.send(null);
}
/**
 * Tokens that a build must include for the project versions (baselines)
 * whose quarterly release falls within the given range, inclusive. The
 * range bounds are given as year * 10 + quarter.
 */
var requiredBuildTokens = [
    {
        token: 'LPD-121430',
        minQuarter: 2023 * 10 + 4,
        maxQuarter: 2026 * 10 + 4
    }
];
/**
 * Returns the quarterly release of the given project version name as
 * year * 10 + quarter (for example 2024.q1.3 is 20241), or -1 if it is
 * not a quarterly release.
 */
function getQuarterlyReleaseNumber(projectVersionName) {
    var match = /^(\d{4})\.q([1-4])(\.|-|$)/i.exec(projectVersionName.trim());
    return match ? (parseInt(match[1]) * 10 + parseInt(match[2])) : -1;
}
/**
 * Returns the name of the selected project version of the create build
 * page, or an empty string if none is selected.
 */
function getSelectedProjectVersionName() {
    var projectNode = querySelector('patcherProjectVersionId');
    if (!projectNode || (projectNode.selectedIndex == -1)) {
        return '';
    }
    var option = projectNode.options[projectNode.selectedIndex];
    return option ? (option.textContent || '').trim() : '';
}
/**
 * Adds any token that the selected project version requires to the build
 * name of the create build page, if the build name does not have it yet.
 */
function addRequiredBuildTokens() {
    var buildNameNode = querySelector('patcherBuildName');
    if (!buildNameNode) {
        return;
    }
    var quarter = getQuarterlyReleaseNumber(getSelectedProjectVersionName());
    if (quarter == -1) {
        return;
    }
    var tokens = buildNameNode.value.split(/\s*,\s*/g).map(it => it.trim()).filter(it => it != '');
    var currentTokens = new Set(tokens.map(it => it.toUpperCase()));
    var missingTokens = requiredBuildTokens.
        filter(it => (it.minQuarter <= quarter) && (quarter <= it.maxQuarter)).
        map(it => it.token).
        filter(it => !currentTokens.has(it));
    if (missingTokens.length == 0) {
        return;
    }
    buildNameNode.value = tokens.concat(missingTokens).join(',');
    buildNameNode.dispatchEvent(new Event('blur'));
}
/**
 * Adds the required tokens whenever the project version of the create
 * build page changes. The listener is on the document, since the portlet
 * can replace the project version select with a copy of it.
 */
function addRequiredBuildTokensListener() {
    if (document.location.pathname.indexOf('/builds/create') == -1) {
        return;
    }
    document.addEventListener('change', function (event) {
        var target = event.target;
        if (target && (target.getAttribute('name') == ns + 'patcherProjectVersionId')) {
            addRequiredBuildTokens();
        }
    });
    addRequiredBuildTokens();
}
var pastTicketsCache = {};
/**
 * Returns a map from the column names of the builds table (the suffix of the
 * header IDs, such as "build-id" or "project-version") to their cell index,
 * so that the columns can be found even when new columns are added.
 */
function getBuildsColumnIndices(root) {
    var headerCells = Array.from(root.querySelectorAll('#' + ns + 'patcherBuildsSearchContainer thead th'));
    var prefix = 'patcherBuildsSearchContainer_col-';
    return headerCells.reduce((acc, next, index) => {
        var pos = next.id.indexOf(prefix);
        if (pos != -1) {
            acc[next.id.substring(pos + prefix.length)] = index;
        }
        return acc;
    }, {});
}
/**
 * Returns the cell of the given row for the named column, or null if the
 * column is not present.
 */
function getBuildsCell(row, columns, name) {
    var index = columns[name];
    return (index === undefined) ? null : (row.cells[index] || null);
}
/**
 * Returns the trimmed text of the given row for the named column, or an
 * empty string if the column is not present.
 */
function getBuildsCellText(row, columns, name) {
    var cell = getBuildsCell(row, columns, name);
    return cell ? (cell.textContent || '').trim() : '';
}
function getHotfixShortNames(hotfixes) {
    return hotfixes.map(it => {
        return (it.indexOf('.q') != -1) ?
            it.substring(it.indexOf('-hotfix') + 1, it.length - 4) :
            it.indexOf('build-') == 0 ? it : it.substring(it.indexOf('-') + 1, it.lastIndexOf('-'));
    });
}
function getTicketBuildCountSummary(ticketId, hotfixes) {
    var summaryElement = document.createElement('span');
    summaryElement.classList.add('nowrap', 'osb-ticket-builds-summary');
    summaryElement.setAttribute('title', getHotfixShortNames(hotfixes).join(', '));
    summaryElement.innerHTML = getTicketLink('', ticketId, ticketId) + ' (' + getHotfixShortNames(hotfixes).join(', ') + ')';
    return summaryElement;
}
function checkFixesFromPreviousBuilds(accountNode, buildNameNode, projectNode, previousBuildsInput) {
    var queryString = getQueryString({
        advancedSearch: true,
        andOperator: true,
        delta: 200,
        patcherBuildAccountEntryCode: accountNode.value,
        patcherProjectVersionIdFilter: projectNode.value
    });
    var accountBuildsURL = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/accounts/view?' + queryString;
    var pastTickets = pastTicketsCache[accountBuildsURL] || {};
    var currentTickets = new Set((buildNameNode.value || '').split(/\s*,\s*/g));
    var missingTickets = Array.from(Object.keys(pastTickets)).
        filter(it => !currentTickets.has(it)).
        sort((a, b) => {
        var splitA = a.split('-');
        var splitB = b.split('-');
        return splitA[0] != splitB[0] ? splitA[0] > splitB[0] ? 1 : -1 :
            parseInt(splitA[1]) - parseInt(splitB[1]);
    });
    previousBuildsInput.innerHTML = '';
    var buildsListLink = document.createElement('a');
    buildsListLink.setAttribute('href', accountBuildsURL);
    buildsListLink.setAttribute('target', '_blank');
    buildsListLink.textContent = 'see builds list';
    var buildsListParagraph = document.createElement('p');
    buildsListParagraph.appendChild(buildsListLink);
    previousBuildsInput.appendChild(buildsListParagraph);
    if (missingTickets.length > 0) {
        var ticketsListParagraph = missingTickets.reduce((acc, next, i) => {
            if (i > 0) {
                acc.appendChild(document.createTextNode(', '));
            }
            acc.appendChild(getTicketBuildCountSummary(next, pastTickets[next]));
            return acc;
        }, document.createElement('p'));
        ticketsListParagraph.setAttribute('inputcssclass', 'osb-patcher-input-wide');
        previousBuildsInput.appendChild(ticketsListParagraph);
        var buttonHolderRow = document.createElement('div');
        buttonHolderRow.classList.add('button-holder', 'osb-patcher-button-row');
        var button = document.createElement('button');
        button.setAttribute('type', 'button');
        button.classList.add('btn', 'osb-patcher-button');
        button.onclick = function () {
            buildNameNode.value += ',' + missingTickets.join(',');
            checkFixesFromPreviousBuilds(accountNode, buildNameNode, projectNode, previousBuildsInput);
            return false;
        };
        var buttonContent = document.createElement('i');
        buttonContent.classList.add('icon-plus-sign');
        button.appendChild(buttonContent);
        buttonHolderRow.appendChild(button);
        previousBuildsInput.appendChild(buttonHolderRow);
    }
    var compactCell = document.querySelector('tr[data-suggestion-type="Previous Builds"] td');
    var ticketCount = missingTickets.length;
    compactCell.innerHTML = '';
    var countSpan = document.createElement('span');
    countSpan.id = 'osb-patcher-missing-ticket-count';
    countSpan.textContent = '' + ticketCount;
    compactCell.appendChild(countSpan);
    compactCell.appendChild(document.createTextNode((ticketCount == 1) ? ' ticket' : ' tickets'));
    return ticketCount;
}
function updateFixesFromPreviousBuilds(accountNode, buildNameNode, projectNode, previousBuildsInput) {
    var queryString = getQueryString({
        advancedSearch: true,
        andOperator: true,
        delta: 200,
        patcherBuildAccountEntryCode: accountNode.value,
        patcherProjectVersionIdFilter: projectNode.value
    });
    var accountBuildsURL = 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/accounts/view?' + queryString;
    var pastTickets = pastTicketsCache[accountBuildsURL] || {};
    if (Object.keys(pastTickets).length > 0) {
        checkFixesFromPreviousBuilds(accountNode, buildNameNode, projectNode, previousBuildsInput);
        return;
    }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', accountBuildsURL);
    xhr.onload = function () {
        // https://stackoverflow.com/questions/20583396/queryselectorall-to-html-from-another-page
        var container = document.implementation.createHTMLDocument().documentElement;
        container.innerHTML = xhr.responseText;
        var columns = getBuildsColumnIndices(container);
        var contentLinks = Array.from(container.querySelectorAll('#' + ns + 'patcherBuildsSearchContainer tbody tr')).
            map((row) => {
            var contentCell = getBuildsCell(row, columns, 'content');
            return contentCell ? contentCell.querySelector('a[title]') : null;
        }).
            filter(it => it != null);
        pastTicketsCache[accountBuildsURL] = contentLinks.
            reduce((acc, next) => {
            var row = next.closest('tr');
            if (getBuildsCellText(row, columns, 'type').toLowerCase() == 'ignore') {
                return acc;
            }
            var patcherStatus = getBuildsCellText(row, columns, 'patcher-status').toLowerCase();
            if (patcherStatus.indexOf('conflict') != -1) {
                return acc;
            }
            if (patcherStatus.indexOf('failed') != -1) {
                return acc;
            }
            if (getBuildsCellText(row, columns, 'engineer-comments').toLowerCase().indexOf('ignore') != -1) {
                return acc;
            }
            var hotfixId = getBuildsCellText(row, columns, 'hotfix');
            if (hotfixId == '') {
                hotfixId = 'build-' + getBuildsCellText(row, columns, 'build-id');
            }
            var newTickets = (next.getAttribute('title') || '').split(/\s*,\s*/g);
            for (var i = 0; i < newTickets.length; i++) {
                var newTicket = newTickets[i];
                if (!acc[newTicket]) {
                    acc[newTicket] = [hotfixId];
                }
                else {
                    acc[newTicket].push(hotfixId);
                }
            }
            return acc;
        }, {});
        checkFixesFromPreviousBuilds(accountNode, buildNameNode, projectNode, previousBuildsInput);
    };
    xhr.send(null);
}
;
function getFixesFromPreviousBuilds() {
    var previousBuildsContainer = document.createElement('div');
    previousBuildsContainer.classList.add('control-group', 'field-wrapper', 'verbose');
    if (document.location.pathname.indexOf('/builds/create') == -1) {
        return previousBuildsContainer;
    }
    var previousBuildsLabel = document.createElement('label');
    previousBuildsLabel.classList.add('control-label');
    previousBuildsLabel.setAttribute('for', '_1_WAR_osbpatcherportlet_previousBuildsTicketList');
    previousBuildsLabel.textContent = 'Previous Builds Ticket Suggestions';
    previousBuildsContainer.appendChild(previousBuildsLabel);
    var previousBuildsInput = document.createElement('div');
    previousBuildsInput.classList.add('input');
    previousBuildsInput.setAttribute('id', '_1_WAR_osbpatcherportlet_previousBuildsTicketList');
    previousBuildsInput.setAttribute('name', '_1_WAR_osbpatcherportlet_previousBuildsTicketList');
    previousBuildsInput.setAttribute('inputcssclass', 'osb-patcher-input-wide');
    previousBuildsContainer.appendChild(previousBuildsInput);
    var accountNode = querySelector('patcherBuildAccountEntryCode');
    var buildNameNode = querySelector('patcherBuildName');
    var projectNode = querySelector('patcherProjectVersionId');
    if (accountNode != null && buildNameNode != null && projectNode != null) {
        updateFixesFromPreviousBuilds(accountNode, buildNameNode, projectNode, previousBuildsInput);
        var refreshPreviousBuilds = updateFixesFromPreviousBuilds.bind(null, accountNode, buildNameNode, projectNode, previousBuildsInput);
        accountNode.addEventListener('blur', refreshPreviousBuilds);
        buildNameNode.addEventListener('blur', refreshPreviousBuilds);
        projectNode.addEventListener('change', refreshPreviousBuilds);
    }
    addRequiredBuildTokensListener();
    var addButton = document.querySelector('button.btn-primary');
    if (addButton) {
        addButton.onclick = function () {
            addRequiredBuildTokens();
            var ticketCountElement = document.getElementById('osb-patcher-missing-ticket-count');
            if (!ticketCountElement) {
                return true;
            }
            if (ticketCountElement.textContent != '0') {
                return confirm('You are missing ' + ticketCountElement.textContent + " tickets from previous builds.\n\nWould you like to proceed anyway?");
            }
            return true;
        };
    }
    return previousBuildsContainer;
}
function getBuildLabel(row, columns) {
    return getBuildsCellText(row, columns, 'hotfix') ||
        getBuildsCellText(row, columns, 'patcher-status').toLowerCase() + ' build ' + getBuildsCellText(row, columns, 'build-id');
}
function getClosestBuildParentIndices(fixes, projectVersions) {
    return fixes.map((element, index, array) => {
        for (var i = index + 1; i < array.length; i++) {
            if (projectVersions[index] != projectVersions[i]) {
                continue;
            }
            if (Array.from(array[i]).filter(it => !element.has(it)).length == 0) {
                return i;
            }
        }
        return -1;
    });
}
function createFixItemElement(ticket, includedInBaseline) {
    var fixSpan = document.createElement('span');
    fixSpan.classList.add('fix-item');
    var fixLink = document.createElement('a');
    fixLink.textContent = ticket;
    fixLink.href = 'https://liferay.atlassian.net/browse/' + ticket;
    fixLink.target = '_blank';
    if (includedInBaseline) {
        fixLink.classList.add('included-in-baseline');
    }
    fixSpan.appendChild(fixLink);
    return fixSpan;
}
function renderBuildComparisons(columns, contentRows, contentCells, fixes, projectVersions, baselineValue) {
    contentCells.forEach((element) => {
        var existingSummary = element.querySelector('.shortened-content');
        if (existingSummary) {
            existingSummary.remove();
        }
    });
    var baselineIndex = (baselineValue == 'closest') ? -1 : parseInt(baselineValue);
    var parentIndices = (baselineIndex == -1) ?
        getClosestBuildParentIndices(fixes, projectVersions) :
        fixes.map((_element, index) => (index == baselineIndex) ? -1 : baselineIndex);
    contentCells.forEach((element, index) => {
        var parent = parentIndices[index];
        if (parent == -1) {
            return;
        }
        var shortContentElement = document.createElement('p');
        shortContentElement.classList.add('shortened-content');
        if (projectVersions[index] != projectVersions[parent]) {
            shortContentElement.appendChild(document.createTextNode('comparison not possible (project version differs from ' + getBuildLabel(contentRows[parent], columns) + ')'));
            element.append(shortContentElement);
            return;
        }
        shortContentElement.appendChild(document.createTextNode(getBuildLabel(contentRows[parent], columns)));
        Array.from(fixes[index]).filter(it => !fixes[parent].has(it)).forEach(it => {
            shortContentElement.appendChild(createFixItemElement(it, false));
        });
        if (baselineIndex != -1) {
            Array.from(fixes[parent]).filter(it => !fixes[index].has(it)).forEach(it => {
                shortContentElement.appendChild(createFixItemElement(it, true));
            });
        }
        element.append(shortContentElement);
    });
}
async function updatePreviousBuildsContent() {
    if (document.location.pathname.indexOf('/accounts/view') == -1) {
        return;
    }
    var buildsContainer = await waitForElement('patcherBuildsSearchContainer');
    var contentHeader = await waitForElement('patcherBuildsSearchContainer_col-content');
    var columns = getBuildsColumnIndices(document);
    if ((columns['content'] === undefined) || (columns['project-version'] === undefined)) {
        return;
    }
    var contentRows = Array.from(buildsContainer.querySelectorAll('tbody tr')).
        filter((row) => getBuildsCell(row, columns, 'content') != null);
    var contentCells = contentRows.map((element) => getBuildsCell(element, columns, 'content'));
    var fixes = contentCells.map((element) => {
        var fixesLink = element.querySelector('a');
        var fixesList = fixesLink ? fixesLink.getAttribute('title') || '' : '';
        return new Set(fixesList.split(/\s*,\s*/gi));
    });
    var projectVersions = contentRows.map((row) => getBuildsCellText(row, columns, 'project-version'));
    var baselineLabel = document.createElement('label');
    baselineLabel.setAttribute('for', ns + 'patcherBuildsBaselineSelect');
    baselineLabel.textContent = 'Content (comparison)';
    var baselineSelect = document.createElement('select');
    baselineSelect.id = ns + 'patcherBuildsBaselineSelect';
    var closestBuildOption = document.createElement('option');
    closestBuildOption.value = 'closest';
    closestBuildOption.textContent = 'most similar build';
    baselineSelect.appendChild(closestBuildOption);
    contentRows.forEach((row, index) => {
        var buildOption = document.createElement('option');
        buildOption.value = '' + index;
        buildOption.textContent = getBuildLabel(row, columns);
        baselineSelect.appendChild(buildOption);
    });
    baselineSelect.addEventListener('change', function () {
        renderBuildComparisons(columns, contentRows, contentCells, fixes, projectVersions, baselineSelect.value);
    });
    contentHeader.appendChild(baselineSelect);
    renderBuildComparisons(columns, contentRows, contentCells, fixes, projectVersions, baselineSelect.value);
}
function isCMSVersion(version) {
    return version.toLowerCase().indexOf('-cms') != -1;
}
// The IDs of the product versions (such as DXP 7.4 or Quarterly Releases),
// keyed by their text, which are read from the same page as the project
// versions (see getProjectVersionsFromDOM).
var productVersionIds = {};
function getProductVersionsFromDOM(doc) {
    var productVersionSelect = doc.querySelector('select[name="_1_WAR_osbpatcherportlet_patcherProductVersionId"]');
    if (!productVersionSelect) {
        return {};
    }
    return Array.from(productVersionSelect.options)
        .filter(opt => opt.value && (opt.value != '0') && (opt.text || '').trim())
        .reduce((acc, next) => {
        acc[next.text.trim()] = next.value;
        return acc;
    }, {});
}
// Returns the ID of the product version that a release line's project
// versions belong to: DXP 7.0 to DXP 7.4, or Quarterly Releases.
function getProductVersionId(line) {
    var productVersionText = /\.q[1-4]$/.test(line) ? 'Quarterly Releases' : 'DXP ' + line;
    return productVersionIds[productVersionText] || '';
}
// Extract project version text directly from the select options
function getProjectVersionsFromDOM(doc) {
    var productVersions = getProductVersionsFromDOM(doc);
    if (Object.keys(productVersions).length > 0) {
        productVersionIds = productVersions;
    }
    var projectVersionIdFilter = doc.getElementById('_1_WAR_osbpatcherportlet_patcherProjectVersionIdFilter');
    if (!projectVersionIdFilter) {
        return {};
    }
    return Array.from(projectVersionIdFilter.options)
        .filter(opt => opt.text && !isCMSVersion(opt.text))
        .reduce((acc, next) => {
        acc[next.text.trim()] = next.value;
        return acc;
    }, {});
}
var projectVersionsPromise = null;
function getFixesTabURL() {
    var tabLinks = Array.from(document.querySelectorAll('ul.nav.nav-tabs li.tab a'));
    for (var i = 0; i < tabLinks.length; i++) {
        if ((tabLinks[i].textContent || '').trim() == 'Fixes' && tabLinks[i].href) {
            return tabLinks[i].href;
        }
    }
    return '/group/guest/patching/-/osb_patcher';
}
// The project version select only exists on the fixes page, so if we
// are on some other page, fetch the fixes page and read it from there.
function getProjectVersions() {
    if (projectVersionsPromise) {
        return projectVersionsPromise;
    }
    var activeTab = document.querySelector('.tab.active');
    var activeTabName = activeTab ? (activeTab.textContent || '').trim() : '';
    if (activeTabName == 'Fixes') {
        var projectVersions = getProjectVersionsFromDOM(document);
        if (Object.keys(projectVersions).length > 0) {
            projectVersionsPromise = Promise.resolve(projectVersions);
            return projectVersionsPromise;
        }
    }
    projectVersionsPromise = fetch(getFixesTabURL())
        .then(response => response.text())
        .then(html => getProjectVersionsFromDOM(new DOMParser().parseFromString(html, 'text/html')))
        .catch(err => {
        console.error('Unable to load project versions from the fixes page', err);
        projectVersionsPromise = null;
        return {};
    });
    return projectVersionsPromise;
}
// Patcher fix statuses (the statusFilter of the fixes list)
var FIX_STATUS_COMPLETE = '100';
var FIX_STATUS_FAILED = '103';
var FIX_STATUS_REBASE_CONFLICT = '111';
// The project versions with a fix for each token, keyed by fix status and
// then by token.
var patcherFixVersionsCache = {};
function getPatcherFixVersionsStatusCache(status) {
    return patcherFixVersionsCache[status] = patcherFixVersionsCache[status] || {};
}
async function getPatcherFixVersionsPage(token, page, status) {
    var params = new URLSearchParams();
    params.append('p_p_id', portletId);
    params.append('p_p_state', 'exclusive');
    params.append(ns + 'advancedSearch', 'true');
    params.append(ns + 'andOperator', 'true');
    params.append(ns + 'patcherFixName', token);
    params.append(ns + 'statusFilter', status);
    params.append(ns + 'delta', '200');
    params.set(ns + 'cur', String(page));
    return fetch('/group/guest/patching?' + params.toString());
}
async function getPatcherFixVersions(token, tokensSet, status) {
    var statusCache = getPatcherFixVersionsStatusCache(status);
    if (statusCache[token]) {
        updateSpinner(1);
        return {
            token,
            foundVersions: statusCache[token],
        };
    }
    var parser = new DOMParser();
    var response = await getPatcherFixVersionsPage(token, 1, status);
    var initialResponseDocument = parser.parseFromString(await response.text(), 'text/html');
    var lastButton = initialResponseDocument.querySelector('#' + ns + 'patcherFixsSearchContainerPageIteratorBottom ul.lfr-pagination-buttons li.last');
    var responseDocuments = [initialResponseDocument];
    if (lastButton && !lastButton.classList.contains('disabled')) {
        var lastLink = lastButton.querySelector('a');
        var lastURLParams = new URL(lastLink.href).searchParams;
        var pageCount = parseInt(lastURLParams.get(ns + 'cur') || '1');
        var responseTexts = await Promise.all(Array.from({ length: pageCount - 1 }, (_, index) => getPatcherFixVersionsPage(token, index + 2, status).then(it => it.text())));
        responseDocuments = responseDocuments.concat(responseTexts.map(it => parser.parseFromString(it, 'text/html')));
    }
    var foundVersions = responseDocuments.reduce((acc, next) => {
        var newFoundVersions = Array.from(next.querySelectorAll('#' + ns + 'patcherFixsSearchContainerSearchContainer table tbody tr'))
            // .filter(row => {
            //     var contentCell = row.querySelector('td:nth-child(3)');
            //     if (!contentCell || !contentCell.textContent) {
            //         return false;
            //     }
            //     var tokenList = contentCell.textContent.split(',').filter(it => it).map(it => it.trim());
            //     return tokenList.length > 0 && tokenList.every(it => tokensSet.has(it));
            // })
            .map(row => {
            var versionCell = row.querySelector('td:nth-child(6)');
            if (!versionCell || !versionCell.textContent) {
                return null;
            }
            return versionCell.textContent.trim();
        })
            .filter(it => it);
        return acc.concat(newFoundVersions);
    }, []);
    var resultSet = new Set(foundVersions.filter(it => !isCMSVersion(it)));
    statusCache[token] = resultSet;
    updateSpinner(1);
    return {
        token,
        foundVersions: resultSet,
    };
}
// Helper: Modular fetch API call with URL-encoded body
async function getAllPatcherFixVersions(tokensList, tokensSet, status) {
    var fixVersionsList = await Promise.all(tokensList.map(token => getPatcherFixVersions(token, tokensSet, status)));
    return fixVersionsList.reduce((acc, next) => {
        acc[next.token] = next.foundVersions;
        return acc;
    }, {});
}
function getPatcherPortalFixSearchURL(tokens, version, projectVersions, status = FIX_STATUS_COMPLETE) {
    if (!(version in projectVersions)) {
        return null;
    }
    var params = new URLSearchParams();
    params.append('p_p_id', portletId);
    params.append('p_p_state', 'maximized');
    params.append(ns + 'advancedSearch', 'true');
    params.append(ns + 'andOperator', 'true');
    params.append(ns + 'patcherFixName', tokens.join(','));
    params.append(ns + 'statusFilter', status);
    params.append(ns + 'delta', '200');
    params.append(ns + 'patcherProjectVersionIdFilter', projectVersions[version]);
    return `/group/guest/patching?${params.toString()}`;
}
// The fix pack (or update, for 7.3) that each 7.0, 7.1, 7.2 and 7.3 service
// pack is equivalent to, indexed by service pack number (7.2 SP3 is 7.2 FP8,
// and 7.0 SP9 is 7.0 DE60), matching liferay-faster-deploy/jira/releases.py.
var servicePackFixPacks = {
    '7.0': [0, 7, 12, 14, 22, 30, 32, 40, 50, 60, 70, 80, 87, 90, 93, 96, 99, 102],
    '7.1': [0, 5, 10, 15, 17, 20, 23, 26, 28],
    '7.2': [0, 2, 5, 8, 11, 14, 17, 19, 20],
    '7.3': [0, 1, 2, 3],
};
// Returns the release line and patch level of a Patcher project version (such
// as 2025.q1.5, 7.4.13-u92 or fix-pack-dxp-8-7210) or a Jira fix version (such
// as 2025.Q1.5, 7.4.13 DXP U92, 7.2.10 DXP FP8 or 7.2.10.3 DXP SP3), or null if
// it isn't part of a release line with numbered patch levels. The release
// lines are quarterly releases (such as 2025.q1), 7.4, 7.3, 7.2, 7.1 and 7.0.
function parseVersionLevel(version) {
    if (!version) {
        return null;
    }
    var v = version.trim();
    var m;
    if (m = v.match(/^(\d{4})\.q([1-4])\.(\d+)/i)) {
        return { line: m[1] + '.q' + m[2], level: parseInt(m[3]) };
    }
    // Patcher project versions
    if (m = v.match(/^7\.4\.13-u(\d+)/)) {
        return { line: '7.4', level: parseInt(m[1]) };
    }
    if (/^7\.4\.13-ga1/.test(v)) {
        return { line: '7.4', level: 0 };
    }
    if (m = v.match(/^fix-pack-base-7([0-4])(?:10|13)(?:-private)?$/)) {
        return { line: '7.' + m[1], level: 0 };
    }
    if (m = v.match(/^fix-pack-(?:de|dxp)-(\d+)-7([0-3])10(?:-private)?$/)) {
        return { line: '7.' + m[2], level: parseInt(m[1]) };
    }
    // Jira fix versions
    if (m = v.match(/^7\.4\.13 DXP U(\d+)/i)) {
        return { line: '7.4', level: parseInt(m[1]) };
    }
    if (m = v.match(/^7\.4\.(?:3|13)\.(\d+)\s+(?:CE\s+)?GA/i)) {
        var ga = parseInt(m[1]);
        return (ga >= 15) ? { line: '7.4', level: ga } : (ga > 4) ? { line: '7.4', level: ga - 4 } : null;
    }
    if (m = v.match(/^7\.([0-4])\.\d+ DXP GA1/i)) {
        return { line: '7.' + m[1], level: 0 };
    }
    if (m = v.match(/^7\.3\.10(?:\.\d+)? DXP (?:U|FP)\s*(\d+)/i)) {
        return { line: '7.3', level: parseInt(m[1]) };
    }
    if (m = v.match(/^7\.([0-2])\.\d+ DXP FP\s*(\d+)/i)) {
        return { line: '7.' + m[1], level: parseInt(m[2]) };
    }
    if (m = v.match(/^7\.([0-3])\.\d+(?:\.\d+)?[\s.-]*(?:DXP\s*)?SP\s*(\d+)/i)) {
        var fixPack = servicePackFixPacks['7.' + m[1]][parseInt(m[2])];
        return (fixPack === undefined) ? null : { line: '7.' + m[1], level: fixPack };
    }
    return null;
}
function getVersionLine(version) {
    var parsed = parseVersionLevel(version);
    return parsed ? parsed.line : null;
}
// Orders release lines from oldest to newest: 7.0 to 7.4, then the quarterly
// releases.
function getLineOrder(line) {
    var m = line.match(/^(\d{4})\.q([1-4])$/);
    if (m) {
        return parseInt(m[1]) * 10 + parseInt(m[2]);
    }
    m = line.match(/^7\.(\d)$/);
    return m ? 70 + parseInt(m[1]) : 0;
}
function isLTSLine(line) {
    return /\.q1$/.test(line);
}
function compareVersionLevels(a, b) {
    if (a.line != b.line) {
        return getLineOrder(a.line) - getLineOrder(b.line);
    }
    return a.level - b.level;
}
// Compares two version names (Patcher or Jira) by release line and patch
// level, putting names that aren't part of a release line first.
function compareFixVersionNames(a, b) {
    var aLevel = parseVersionLevel(a);
    var bLevel = parseVersionLevel(b);
    if (!aLevel || !bLevel) {
        return (aLevel ? 1 : 0) - (bLevel ? 1 : 0);
    }
    return compareVersionLevels(aLevel, bLevel);
}
// Returns the short name of a patch level, matching the names used by the LSV
// checker (such as 2025.q1.5, 7.4.13-u92, 7.3.10-u3, 7.2.10-fp8 or 7.0.10-de60).
function getReleaseName(level) {
    if (/\.q[1-4]$/.test(level.line)) {
        return level.line + '.' + level.level;
    }
    var base = (level.line == '7.4') ? '7.4.13' : level.line + '.10';
    if (level.level == 0) {
        return base + '-ga1';
    }
    var type = ((level.line == '7.4') || (level.line == '7.3')) ? 'u' : (level.line == '7.0') ? 'de' : 'fp';
    return base + '-' + type + level.level;
}
function compareProjectVersionNames(a, b) {
    var result = compareFixVersionNames(a, b);
    if (result != 0) {
        return result;
    }
    return a > b ? 1 : a < b ? -1 : 0;
}
function getParsedFixVersions(jiraStatus) {
    if (!jiraStatus) {
        return [];
    }
    var targets = [];
    for (var original of jiraStatus.fixVersions) {
        var parsed = parseVersionLevel(original);
        if (parsed) {
            targets.push({ original: original, clean: getReleaseName(parsed), line: parsed.line, level: parsed.level });
        }
    }
    targets.sort(compareVersionLevels);
    return targets;
}
// Returns HTML showing which baselines have the fix: one line per release line
// that has a hotfix for it, with a small square for each patch level in that
// release line, followed by whether that release line has the fix. When a
// release line is selected, only that release line is shown.
//
// - blue: a hotfix is available (and links to it)
// - green: the release itself includes the fix
// - red: affected with no hotfix (only known when checking the fix status)
// - grey: no hotfix
//
// The release line being checked is highlighted and followed by its status,
// and the patch level being checked is outlined.
function getAvailableBaselinesHTML(tokens, fixVersions, projectVersions, fixStatus) {
    var lineFixes = {};
    if (fixStatus) {
        for (var target of getParsedFixVersions(fixStatus.jiraStatus)) {
            lineFixes[target.line] = target;
        }
    }
    // Versions that aren't part of a release line (such as marketplace apps)
    // are left out.
    var lineVersions = {};
    fixVersions.forEach(version => {
        var line = getVersionLine(version);
        if (line) {
            lineVersions[line] = lineVersions[line] || new Set();
            lineVersions[line].add(version);
        }
    });
    // When checking one release line, only show that release line. Otherwise,
    // also show the release lines that have the fix in a release.
    if (fixStatus && fixStatus.prefix) {
        lineVersions = {
            [fixStatus.prefix]: lineVersions[fixStatus.prefix] || new Set(),
        };
    }
    else {
        Object.keys(lineFixes).forEach(fixLine => {
            lineVersions[fixLine] = lineVersions[fixLine] || new Set();
        });
    }
    for (var version of Object.keys(projectVersions)) {
        var line = getVersionLine(version);
        if (line && lineVersions[line]) {
            lineVersions[line].add(version);
        }
    }
    var lines = Object.keys(lineVersions)
        .filter(line => lineVersions[line].size > 0)
        .map(line => ({
        line: line,
        versions: Array.from(lineVersions[line]).sort(compareProjectVersionNames),
    }));
    lines.sort((a, b) => compareProjectVersionNames(a.versions[0], b.versions[0]));
    var linesHTML = lines.map(item => {
        var lineFix = lineFixes[item.line] || null;
        var isSelectedLine = !!fixStatus && (item.line == fixStatus.prefix);
        var isAffectedKnown = !!fixStatus && !!fixStatus.jiraStatus && (!!lineFix || isSelectedLine);
        var hotfixCount = item.versions.filter(version => fixVersions.has(version)).length;
        var selectedLevel = (fixStatus && isSelectedLine) ? parseVersionLevel(fixStatus.selectedVersion) : null;
        var squaresHTML = item.versions.map(version => {
            var classNames = ['bulk-search-square'];
            var title = version;
            var versionLevel = parseVersionLevel(version);
            if (lineFix && (versionLevel.level >= lineFix.level)) {
                classNames.push('bulk-search-square-released');
                title += ': fixed in ' + lineFix.clean;
            }
            else if (fixVersions.has(version)) {
                classNames.push('bulk-search-square-hotfix');
                title += ': hotfix available';
            }
            else if (isAffectedKnown) {
                classNames.push('bulk-search-square-affected');
                title += ': affected, no hotfix';
            }
            else {
                title += ': no hotfix';
            }
            if (selectedLevel && (versionLevel.level == selectedLevel.level)) {
                classNames.push('bulk-search-square-selected');
            }
            var url = fixVersions.has(version) ? getPatcherPortalFixSearchURL(tokens, version, projectVersions) : null;
            if (url) {
                return `<a class="${classNames.join(' ')}" href="${url}" target="_blank" title="${title}"></a>`;
            }
            return `<span class="${classNames.join(' ')}" title="${title}"></span>`;
        }).join('');
        var summary = [];
        if (fixStatus && isSelectedLine) {
            if (!fixStatus.jiraStatus && fixStatus.unknownReason) {
                summary.push(`<span class="label label-default">Unknown</span> <span class="bulk-search-status-text">${fixStatus.unknownReason}</span>`);
            }
            else {
                summary.push(getTicketSecurityStatus(fixStatus.prefix, fixStatus.selectedVersion, fixStatus.jiraStatus));
            }
        }
        else if (fixStatus && fixStatus.jiraStatus) {
            if (lineFix) {
                summary.push(getStatusBadgeHTML('label-success', 'Fixed', 'fixed in ' + getFixVersionHTML(lineFix)));
            }
            else {
                summary.push(getStatusBadgeHTML('label-default', 'No fix', `not fixed in <span class="bulk-search-ticket-name">${item.line}</span>; ${getOtherFixHTML(getParsedFixVersions(fixStatus.jiraStatus), item.line)}`));
            }
        }
        if (hotfixCount > 0) {
            summary.push(`<span class="bulk-search-line-count">${hotfixCount} of ${item.versions.length} with hotfixes</span>`);
        }
        // When checking one release line, it's the only line, and the column
        // header already names it.
        var lineNameHTML = (fixStatus && fixStatus.prefix) ? '' : `<span class="bulk-search-line-name">${item.line}</span>`;
        return `
      <div class="bulk-search-line">
        ${lineNameHTML}
        <span class="bulk-search-squares">${squaresHTML}</span>
        <span class="bulk-search-line-summary">${summary.join(' ')}</span>
      </div>
    `;
    }).join('');
    return linesHTML;
}
function getBulkSearchLegendHTML() {
    var items = [
        ['bulk-search-square-released', 'fixed in the release'],
        ['bulk-search-square-hotfix', 'affected, hotfix available'],
        ['bulk-search-square-affected', 'affected, no hotfix'],
        ['', 'no hotfix (fix status unknown)'],
        ['bulk-search-square-selected', 'checked patch level'],
    ];
    return '<div class="bulk-search-legend">' + items.map(item => `<span><span class="bulk-search-square ${item[0]}"></span> ${item[1]}</span>`).join('') + '</div>';
}
async function getJiraFieldsGraph(tokens) {
    const fields = {};
    const prefixes = ['LPE', 'LPD', 'LPS', 'LPSA', 'COMMERCE', 'LSV'];
    tokens = tokens.filter(token => prefixes.some(prefix => token.startsWith(prefix)));
    while (tokens.length > 0) {
        const issues = await getJiraIssuesByKey(tokens, ['key', 'issuelinks', 'versions', 'fixVersions', 'customfield_10563', 'customfield_10886'], [], false);
        tokens = [];
        for (const issue of issues) {
            if (!issue.fields) {
                continue;
            }
            const key = issue.key;
            fields[key] = issue.fields;
            if (!issue.fields.issuelinks) {
                continue;
            }
            for (const link of issue.fields.issuelinks) {
                const linkedIssue = link.outwardIssue || link.inwardIssue;
                if (!linkedIssue) {
                    continue;
                }
                const linkedIssueKey = linkedIssue.key;
                if (linkedIssueKey in fields || !prefixes.some(prefix => linkedIssueKey.startsWith(prefix))) {
                    continue;
                }
                if (key.startsWith('LPE-')) {
                    if (!linkedIssueKey.startsWith('LPE-')) {
                        tokens.push(linkedIssueKey);
                    }
                }
                else if (!key.startsWith('LSV-')) {
                    if (linkedIssueKey.startsWith('LPE-') || linkedIssueKey.startsWith('LSV-')) {
                        tokens.push(linkedIssueKey);
                    }
                }
            }
        }
    }
    return fields;
}
function isApplicableFixVersion(fvName, targetVersion) {
    const fvLine = getVersionLine(fvName);
    return !!fvLine && (fvLine === getVersionLine(targetVersion));
}
async function getJiraSecurityStatusRecord(tokens) {
    if (tokens.length === 0) {
        return {};
    }
    try {
        await getJiraAPIResponse('/rest/api/3/myself');
    }
    catch (e) {
        return {};
    }
    const jiraFieldsGraph = await getJiraFieldsGraph(tokens);
    updateSpinner(1);
    const record = {};
    for (const key of Object.keys(jiraFieldsGraph)) {
        const issue = jiraFieldsGraph[key];
        if (!issue) {
            continue;
        }
        // Determine lsvKeys
        const lsvKeys = new Set();
        if (key.startsWith('LSV-')) {
            lsvKeys.add(key);
        }
        else {
            if (issue.issuelinks) {
                for (const link of issue.issuelinks) {
                    const linkedIssue = link.outwardIssue || link.inwardIssue;
                    if (linkedIssue) {
                        const lk = linkedIssue.key;
                        if (lk.startsWith('LSV-') && lk in jiraFieldsGraph) {
                            lsvKeys.add(lk);
                        }
                        else if ((lk.startsWith('LPS-') || lk.startsWith('LPD-')) && lk in jiraFieldsGraph) {
                            const parentIssue = jiraFieldsGraph[lk];
                            if (parentIssue && parentIssue.issuelinks) {
                                for (const plink of parentIssue.issuelinks) {
                                    const plinkedIssue = plink.outwardIssue || plink.inwardIssue;
                                    if (plinkedIssue) {
                                        const plk = plinkedIssue.key;
                                        if (plk.startsWith('LSV-') && plk in jiraFieldsGraph) {
                                            lsvKeys.add(plk);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        // Pool this issue and its directly linked parent/related issues (for fallback)
        const pooledIssues = [issue];
        if (issue.issuelinks) {
            for (const link of issue.issuelinks) {
                const linkedIssue = link.outwardIssue || link.inwardIssue;
                if (linkedIssue && linkedIssue.key in jiraFieldsGraph) {
                    pooledIssues.push(jiraFieldsGraph[linkedIssue.key]);
                }
            }
        }
        // Step 1: Collect affects versions from linked LSV tickets
        const lsvAffectsMap = new Map();
        for (const lk of lsvKeys) {
            const lsvIssue = jiraFieldsGraph[lk];
            if (lsvIssue && lsvIssue.versions) {
                for (const ver of lsvIssue.versions) {
                    if (ver && ver.name) {
                        lsvAffectsMap.set(ver.name, `${lk} via versions`);
                    }
                }
            }
        }
        // Step 2: Extract pooled fix_versions (including customfield_10886)
        const stdFixVersionsMap = new Map();
        for (const issueNode of pooledIssues) {
            const tKey = Object.keys(jiraFieldsGraph).find(k => jiraFieldsGraph[k] === issueNode) || key;
            if (issueNode.fixVersions) {
                for (const fv of issueNode.fixVersions) {
                    if (fv && fv.name) {
                        // Prefer the ticket itself, do not overwrite if already set by a prior issue (like the ticket itself)
                        if (!stdFixVersionsMap.has(fv.name)) {
                            stdFixVersionsMap.set(fv.name, `${tKey} via fixVersions`);
                        }
                    }
                }
            }
            const cfVal = issueNode.customfield_10886;
            if (cfVal) {
                if (Array.isArray(cfVal)) {
                    for (const fv of cfVal) {
                        if (fv && fv.name) {
                            if (!stdFixVersionsMap.has(fv.name)) {
                                stdFixVersionsMap.set(fv.name, `${tKey} via customfield_10886`);
                            }
                        }
                    }
                }
                else if (typeof cfVal === 'object') {
                    const name = cfVal.name;
                    if (name) {
                        if (!stdFixVersionsMap.has(name)) {
                            stdFixVersionsMap.set(name, `${tKey} via customfield_10886`);
                        }
                    }
                }
            }
        }
        const finalFixVersionsMap = new Map();
        if (lsvAffectsMap.size > 0) {
            // Use compareFixVersionNames to resolve each affected version from lsvAffectsMap 
            // to the closest fix version chronologically after it from stdFixVersionsMap,
            // restricted to the correct release line via isApplicableFixVersion.
            for (const [ver, source] of lsvAffectsMap.entries()) {
                const candidates = Array.from(stdFixVersionsMap.keys())
                    .filter(candidate => !isCMSVersion(candidate) && isApplicableFixVersion(candidate, ver) && compareFixVersionNames(candidate, ver) > 0);
                if (candidates.length > 0) {
                    candidates.sort(compareFixVersionNames);
                    const closestFix = candidates[0];
                    const closestSource = stdFixVersionsMap.get(closestFix);
                    finalFixVersionsMap.set(closestFix, `${closestSource}`);
                }
            }
            // Also combine with customfield_10886 precise fix versions from pooled issues
            for (const issueNode of pooledIssues) {
                const tKey = Object.keys(jiraFieldsGraph).find(k => jiraFieldsGraph[k] === issueNode) || key;
                const cfVal = issueNode.customfield_10886;
                if (cfVal) {
                    if (Array.isArray(cfVal)) {
                        for (const fv of cfVal) {
                            if (fv && fv.name) {
                                // Prefer the ticket itself or previously resolved closestFix, do not overwrite
                                if (!finalFixVersionsMap.has(fv.name)) {
                                    finalFixVersionsMap.set(fv.name, `${tKey} via customfield_10886`);
                                }
                            }
                        }
                    }
                    else if (typeof cfVal === 'object') {
                        const name = cfVal.name;
                        if (name) {
                            if (!finalFixVersionsMap.has(name)) {
                                finalFixVersionsMap.set(name, `${tKey} via customfield_10886`);
                            }
                        }
                    }
                }
            }
        }
        else {
            for (const [ver, source] of stdFixVersionsMap.entries()) {
                finalFixVersionsMap.set(ver, source);
            }
        }
        const fixVersions = [];
        for (const [ver, source] of finalFixVersionsMap.entries()) {
            if (isCMSVersion(ver)) {
                continue;
            }
            fixVersions.push(`${ver} (${source})`);
        }
        // The CVEs come from the LSV tickets linked to this ticket, either directly
        // or through a development ticket (LPS, LPD, LPSA, COMMERCE).
        const cveLSVKeys = new Set();
        for (const lk of getLinkedIssueKeys(issue)) {
            if (lk.startsWith('LSV-')) {
                cveLSVKeys.add(lk);
            }
            else if (isSecurityDevToken(lk)) {
                for (const plk of getLinkedIssueKeys(jiraFieldsGraph[lk])) {
                    if (plk.startsWith('LSV-')) {
                        cveLSVKeys.add(plk);
                    }
                }
            }
        }
        const cves = new Set();
        for (const lk of cveLSVKeys) {
            getLSVCVEs(lk, jiraFieldsGraph[lk]).forEach(cve => cves.add(cve));
        }
        record[key] = {
            fixVersions: fixVersions,
            cves: Array.from(cves).sort(compareTicketNames),
        };
    }
    return record;
}
async function getJiraAPIResponse(path) {
    return new Promise((resolve, reject) => {
        GM.xmlHttpRequest({
            method: 'GET',
            url: 'https://liferay.atlassian.net' + path,
            responseType: 'json',
            onload: function (r) {
                if (r.status == 200) {
                    resolve(r);
                }
                else if (r.status == 429) {
                    var retryAfter = (parseInt(r.getResponseHeader('Retry-After') || '0') + 1) * 1000;
                    setTimeout(getJiraAPIResponse.bind(null, path), retryAfter);
                }
                else {
                    reject(new Error("Empty response"));
                }
            },
            onerror: reject,
            ontimeout: reject,
        });
    });
}
async function getJiraIssuesByKey(tokens, fields, expand, render) {
    var issues = [];
    const chunkSize = 100;
    for (let i = 0; i < tokens.length; i += chunkSize) {
        const chunk = tokens.slice(i, i + chunkSize);
        const jql = `key in (${chunk.join(',')})`;
        issues = issues.concat(await getJiraIssues(jql, fields, expand, render));
    }
    return issues;
}
async function getJiraIssues(jql, fields, expand, render) {
    if (render) {
        expand = expand.concat(['renderedFields']);
    }
    const params = new URLSearchParams();
    params.append('jql', jql);
    params.append('maxResults', '100');
    if (fields.length > 0) {
        params.append('fields', fields.join(','));
    }
    else {
        params.append('fields', '*all');
    }
    if (expand.length > 0) {
        params.append('expand', expand.join(','));
    }
    const searchURL = '/rest/api/3/search/jql';
    var issues = [];
    try {
        var r = await getJiraAPIResponse(`${searchURL}?${params.toString()}`);
        var response = r.response;
        issues = issues.concat(response.issues);
        while (!response.isLast && response.nextPageToken) {
            params.set('nextPageToken', response.nextPageToken);
            r = await getJiraAPIResponse(`${searchURL}?${params.toString()}`);
            response = r.response;
            issues = issues.concat(response.issues);
        }
    }
    catch (e) {
        console.error(e);
        return issues;
    }
    return issues;
}
// Badges and wording match the "Liferay Security Vulnerabilities By Release"
// tool (liferay-faster-deploy/packageinfo/lsv_checker.html) for continuity.
function getStatusBadgeHTML(labelClass, text, reason) {
    return `<span class="label ${labelClass}">${text}</span> <span class="bulk-search-status-text">${reason}</span>`;
}
function getFixVersionHTML(target) {
    var source = target.original.match(/\((.*)\)\s*$/);
    var title = source ? ` title="${source[1]}"` : '';
    return `<span class="bulk-search-ticket-name"${title}>${target.clean}</span>`;
}
// Returns the fix outside the selected release line: the earliest fix in the
// next LTS (.q1) release line after it, or else in the next release line after
// it, or else the first fix at all.
function getOtherFixHTML(targets, prefix) {
    if (targets.length == 0) {
        return 'fix version undocumented';
    }
    var laterTargets = targets.filter(t => getLineOrder(t.line) > getLineOrder(prefix));
    var ltsTargets = laterTargets.filter(t => isLTSLine(t.line));
    if (ltsTargets.length > 0) {
        return 'LTS fix in ' + getFixVersionHTML(ltsTargets[0]);
    }
    if (laterTargets.length > 0) {
        return 'fixed in ' + getFixVersionHTML(laterTargets[0]);
    }
    return 'first fixed in ' + getFixVersionHTML(targets[0]);
}
function getTicketSecurityStatus(prefix, selectedVersion, jiraStatus) {
    if (!jiraStatus) {
        return `<span class="label label-default">Unknown</span> <span class="bulk-search-status-text">unable to load from Jira</span>`;
    }
    const targets = getParsedFixVersions(jiraStatus);
    const prefixTargets = targets.filter(t => t.line == prefix);
    // No release in this release line has the fix yet
    if (prefixTargets.length == 0) {
        return getStatusBadgeHTML('label-danger', 'Affected', `not fixed in <span class="bulk-search-ticket-name">${prefix}</span>; ${getOtherFixHTML(targets, prefix)}`);
    }
    const lineFix = prefixTargets[prefixTargets.length - 1];
    const fixedInHTML = 'fixed in ' + getFixVersionHTML(lineFix);
    if (selectedVersion === 'All') {
        return getStatusBadgeHTML('label-success', 'Fixed', fixedInHTML);
    }
    const selectedLevel = parseVersionLevel(selectedVersion);
    if (selectedLevel && (selectedLevel.level >= lineFix.level)) {
        return getStatusBadgeHTML('label-success', 'Not affected', fixedInHTML);
    }
    return getStatusBadgeHTML('label-danger', 'Affected', fixedInHTML);
}
var jiraSecurityStatusCache = {};
function getJiraSecurityStatusCacheKey(tokens) {
    return tokens.slice().sort().join(',');
}
async function getCachedJiraSecurityStatusRecord(tokens) {
    var key = getJiraSecurityStatusCacheKey(tokens);
    if (key in jiraSecurityStatusCache) {
        return jiraSecurityStatusCache[key];
    }
    var record = await getJiraSecurityStatusRecord(tokens);
    // An empty record usually means we couldn't reach Jira (such as not being
    // logged in), so try again next time instead of remembering it.
    if (Object.keys(record).length > 0) {
        jiraSecurityStatusCache[key] = record;
    }
    return record;
}
// LSV-1684 lists its CVEs somewhere other than its CVE field, so they are
// hard-coded here, as they are in security_issue_synonyms.py.
var HARD_CODED_LSV_CVES = {
    'LSV-1684': [
        'CVE-2026-22735', 'CVE-2026-22737', 'CVE-2026-22740', 'CVE-2026-22741',
        'CVE-2026-41838', 'CVE-2026-41839', 'CVE-2026-41840', 'CVE-2026-41841',
        'CVE-2026-41842', 'CVE-2026-41843', 'CVE-2026-41844', 'CVE-2026-41845',
        'CVE-2026-41846', 'CVE-2026-41848', 'CVE-2026-41850', 'CVE-2026-41851',
        'CVE-2026-41852', 'CVE-2026-41853', 'CVE-2026-41854'
    ],
};
var SECURITY_DEV_PREFIXES = ['LPS-', 'LPD-', 'LPSA-', 'COMMERCE-'];
function isCVEToken(token) {
    return token.indexOf('CVE-') == 0 || token.indexOf('PRISMA-') == 0;
}
function isLSVToken(token) {
    return token.indexOf('LSV-') == 0;
}
// CVEs and LSV tickets are not fixes themselves, so bulk search looks for the
// LPE tickets that fix them instead.
function isSecurityToken(token) {
    return isCVEToken(token) || isLSVToken(token);
}
function isSecurityDevToken(token) {
    return SECURITY_DEV_PREFIXES.some(prefix => token.indexOf(prefix) == 0);
}
function compareTicketNames(a, b) {
    return a.localeCompare(b, undefined, { numeric: true });
}
function getLinkedIssueKeys(fields) {
    if (!fields || !fields.issuelinks) {
        return [];
    }
    return fields.issuelinks
        .map(link => (link.outwardIssue || link.inwardIssue))
        .filter(linkedIssue => !!linkedIssue)
        .map(linkedIssue => linkedIssue.key);
}
// Returns the CVEs that an LSV ticket fixes, which are listed in its CVE field
// (customfield_10563).
function getLSVCVEs(key, fields) {
    var cves = new Set(HARD_CODED_LSV_CVES[key] || []);
    var cveField = fields && fields.customfield_10563;
    if (typeof cveField === 'string') {
        for (var cve of (cveField.match(/\b(?:CVE|PRISMA)-\d{4}-\d+\b/gi) || [])) {
            cves.add(cve.toUpperCase());
        }
    }
    return Array.from(cves).sort(compareTicketNames);
}
// Remembers the LPE tickets for each CVE or LSV ticket, and the CVEs for each
// LSV ticket, since changing the bulk search options re-runs the search.
var securityTokenToLPECache = {};
var lsvToCVECache = {};
async function getSecurityTokenToLPELookup(tokens) {
    var uncachedTokens = tokens.filter(token => !(token in securityTokenToLPECache));
    if (uncachedTokens.length > 0) {
        addSpinner(2);
        var lookup = await fetchSecurityTokenLookup(uncachedTokens);
        removeSpinner();
        // If we couldn't reach Jira (such as not being logged in), try again next
        // time instead of remembering that there were no LPE tickets.
        if (lookup) {
            for (var token of uncachedTokens) {
                securityTokenToLPECache[token] = lookup.lpeKeys[token] || [];
            }
            Object.assign(lsvToCVECache, lookup.lsvCVEs);
        }
    }
    return tokens.reduce((acc, token) => {
        acc[token] = securityTokenToLPECache[token] || [];
        return acc;
    }, {});
}
// Finds the LSV tickets for the CVEs (those whose CVE field, customfield_10563,
// mentions them) along with the LSV tickets that were asked for directly, and
// then finds the LPE tickets linked to those LSV tickets, either directly or
// through a development ticket (LPS, LPD, LPSA, COMMERCE). Returns null if
// Jira could not be reached.
async function fetchSecurityTokenLookup(tokens) {
    try {
        await getJiraAPIResponse('/rest/api/3/myself');
    }
    catch (e) {
        return null;
    }
    var lsvFields = ['key', 'issuelinks', 'customfield_10563'];
    var cves = tokens.filter(isCVEToken);
    var requestedCVEs = new Set(cves);
    var requestedLSVKeys = new Set(tokens.filter(isLSVToken));
    var lsvIssues = [];
    const chunkSize = 20;
    for (let i = 0; i < cves.length; i += chunkSize) {
        const chunk = cves.slice(i, i + chunkSize);
        const jql = 'project = LSV AND (' + chunk.map(cve => `cf[10563] ~ "\\"${cve}\\""`).join(' OR ') + ')';
        lsvIssues = lsvIssues.concat(await getJiraIssues(jql, lsvFields, [], false));
    }
    var hardCodedLSVKeys = Object.keys(HARD_CODED_LSV_CVES).filter(key => HARD_CODED_LSV_CVES[key].some(cve => requestedCVEs.has(cve)));
    var missingLSVKeys = Array.from(new Set([...hardCodedLSVKeys, ...requestedLSVKeys]))
        .filter(key => !lsvIssues.some(issue => issue.key == key));
    if (missingLSVKeys.length > 0) {
        lsvIssues = lsvIssues.concat(await getJiraIssuesByKey(missingLSVKeys, lsvFields, [], false));
    }
    updateSpinner(1);
    var lpeKeys = {};
    var lsvCVEs = {};
    var devKeyTokens = {};
    var addLPEKey = function (token, lpeKey) {
        (lpeKeys[token] = lpeKeys[token] || new Set()).add(lpeKey);
    };
    for (var lsvIssue of lsvIssues) {
        var issueCVEs = getLSVCVEs(lsvIssue.key, lsvIssue.fields);
        lsvCVEs[lsvIssue.key] = issueCVEs;
        // The LPE tickets for this LSV ticket fix each of the CVEs we asked for
        // that it lists (Jira's text search is fuzzy, so make sure that the CVE
        // field really lists the CVE), and the LSV ticket itself if we asked for
        // it.
        var lsvTokens = issueCVEs.filter(cve => requestedCVEs.has(cve));
        if (requestedLSVKeys.has(lsvIssue.key)) {
            lsvTokens.push(lsvIssue.key);
        }
        for (var linkedKey of getLinkedIssueKeys(lsvIssue.fields)) {
            for (var token of lsvTokens) {
                if (linkedKey.indexOf('LPE-') == 0) {
                    addLPEKey(token, linkedKey);
                }
                else if (isSecurityDevToken(linkedKey)) {
                    (devKeyTokens[linkedKey] = devKeyTokens[linkedKey] || new Set()).add(token);
                }
            }
        }
    }
    var devKeys = Object.keys(devKeyTokens);
    if (devKeys.length > 0) {
        var devIssues = await getJiraIssuesByKey(devKeys, ['key', 'issuelinks'], [], false);
        for (var devIssue of devIssues) {
            var devTokens = devKeyTokens[devIssue.key];
            if (!devTokens) {
                continue;
            }
            for (var linkedKey of getLinkedIssueKeys(devIssue.fields)) {
                if (linkedKey.indexOf('LPE-') == 0) {
                    devTokens.forEach(token => addLPEKey(token, linkedKey));
                }
            }
        }
    }
    updateSpinner(1);
    return {
        lpeKeys: Object.keys(lpeKeys).reduce((acc, token) => {
            acc[token] = Array.from(lpeKeys[token]).sort(compareTicketNames);
            return acc;
        }, {}),
        lsvCVEs: lsvCVEs,
    };
}
function getCVEListHTML(cves) {
    if (cves.length == 0) {
        return '';
    }
    return `<br/><span style="font-weight: normal; font-size: 0.9em; color: #555;">(${cves.map(cve => `<span class="bulk-search-ticket-name">${cve}</span>`).join(', ')})</span>`;
}
function escapeHTML(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function getCreateFixURL(fixName, productVersionId, projectVersionId) {
    var params = new URLSearchParams();
    params.append(ns + 'patcherFixName', fixName);
    params.append(ns + 'patcherProductVersionId', productVersionId);
    params.append(ns + 'patcherProjectVersionId', projectVersionId);
    return 'https://patcher.liferay.com/group/guest/patching/-/osb_patcher/fixes/create?' + params.toString();
}
// Decides what a bulk hotfix for the selected version needs for a Patcher
// token: nothing if the selected version already includes the fix, the
// existing hotfix if there is one for the selected version, the fix that hit
// a conflict when Patcher rebased it onto the selected version, the fix that
// Patcher failed to add automatically to the selected version (so creating a
// fix won't work either), a rebase of a hotfix for an earlier patch level in
// the same release line, or else a new fix.
function getHotfixResolution(patcherToken, jiraStatus, fixVersions, rebaseConflictVersions, failedVersions, selectedVersion, projectVersions) {
    var selectedLevel = parseVersionLevel(selectedVersion);
    var lineFixes = getParsedFixVersions(jiraStatus).filter(t => t.line == selectedLevel.line);
    var lineFix = (lineFixes.length > 0) ? lineFixes[lineFixes.length - 1] : null;
    if (lineFix && (selectedLevel.level >= lineFix.level)) {
        return {
            type: 'unneeded',
            html: getStatusBadgeHTML('label-default', 'Unneeded', 'fixed in ' + getFixVersionHTML(lineFix)),
        };
    }
    if (fixVersions.has(selectedVersion)) {
        var url = getPatcherPortalFixSearchURL([patcherToken], selectedVersion, projectVersions);
        var link = url ? `<a href="${url}" target="_blank">${escapeHTML(selectedVersion)}</a>` : escapeHTML(selectedVersion);
        return {
            type: 'available',
            html: getStatusBadgeHTML('label-success', 'Available', 'hotfix for ' + link),
        };
    }
    if (rebaseConflictVersions.has(selectedVersion)) {
        var url = getPatcherPortalFixSearchURL([patcherToken], selectedVersion, projectVersions, FIX_STATUS_REBASE_CONFLICT);
        var link = url ? `<a href="${url}" target="_blank">${escapeHTML(selectedVersion)}</a>` : escapeHTML(selectedVersion);
        return {
            type: 'rebase-conflict',
            html: getStatusBadgeHTML('label-conflict', 'Rebase conflict', 'conflict rebasing onto ' + link),
        };
    }
    if (failedVersions.has(selectedVersion)) {
        var url = getPatcherPortalFixSearchURL([patcherToken], selectedVersion, projectVersions, FIX_STATUS_FAILED);
        var link = url ? `<a href="${url}" target="_blank">${escapeHTML(selectedVersion)}</a>` : escapeHTML(selectedVersion);
        return {
            type: 'failed',
            html: getStatusBadgeHTML('label-conflict', 'Failed', 'auto-add failed on ' + link),
        };
    }
    var earlierVersions = Array.from(fixVersions).filter(version => {
        var level = parseVersionLevel(version);
        return !!level && (level.line == selectedLevel.line) && (level.level < selectedLevel.level);
    }).sort(compareProjectVersionNames);
    if (earlierVersions.length > 0) {
        var latestVersion = earlierVersions[earlierVersions.length - 1];
        var url = getPatcherPortalFixSearchURL([patcherToken], latestVersion, projectVersions);
        var link = url ? `<a href="${url}" target="_blank">${escapeHTML(latestVersion)}</a>` : escapeHTML(latestVersion);
        return {
            type: 'rebase',
            html: getStatusBadgeHTML('label-warning', 'Rebase', 'hotfix for ' + link),
        };
    }
    var createURL = getCreateFixURL(patcherToken, getProductVersionId(selectedLevel.line), projectVersions[selectedVersion] || '');
    return {
        type: 'create',
        html: `<a class="btn btn-default btn-small bulk-search-create-fix" href="${escapeHTML(createURL)}" target="_blank">Create Fix</a>`,
    };
}
function getRequestedTokensHTML(userTokens) {
    return userTokens.map(token => {
        var cves = isLSVToken(token) ? getCVEListHTML(lsvToCVECache[token] || []) : '';
        return `<div><span class="bulk-search-ticket-name">${escapeHTML(token)}</span>${cves}</div>`;
    }).join('');
}
// Orders tickets by project key and then by number, so that LPE-2 comes
// before LPE-10, and LPS-1 comes before LPSA-1.
function compareTicketKeys(a, b) {
    var aIndex = a.lastIndexOf('-');
    var bIndex = b.lastIndexOf('-');
    var aProject = (aIndex == -1) ? a : a.substring(0, aIndex);
    var bProject = (bIndex == -1) ? b : b.substring(0, bIndex);
    if (aProject != bProject) {
        return aProject < bProject ? -1 : 1;
    }
    return compareTicketNames(a, b);
}
// A section listing the Patcher tokens in one group of the bulk hotfix, as a
// comma-delimited list that can be copied into a build.
function getHotfixTokensSectionHTML(heading, tokens) {
    var tokensHTML = (tokens.length == 0) ?
        '<span class="bulk-search-hotfix-tokens-none">none</span>' :
        escapeHTML(tokens.slice().sort(compareTicketKeys).join(','));
    return `
    <div class="bulk-search-hotfix-tokens">
      <div class="bulk-search-hotfix-tokens-heading">${heading} (${tokens.length}):</div>
      <div class="bulk-search-hotfix-tokens-list">${tokensHTML}</div>
    </div>
  `;
}
function getUnmatchedReason(token) {
    if (!(token in securityTokenToLPECache)) {
        return 'could not search Jira for LSV tickets';
    }
    if (isLSVToken(token) && !(token in lsvToCVECache)) {
        return 'LSV ticket not found';
    }
    return 'no associated LPE tickets found';
}
function getUnmatchedRowHTML(token, reason, isVersionSelected) {
    return `
    <tr class="bulk-search-row-unmatched">
      <td class="bulk-search-requested">${getRequestedTokensHTML([token])}</td>
      <td class="bulk-search-ticket" colspan="${isVersionSelected ? 3 : 2}">${getStatusBadgeHTML('label-danger', 'No match', 'no Patcher tokens found: ' + reason)}</td>
    </tr>
  `;
}
function getBulkSearchURL(tokens, version) {
    var params = new URLSearchParams();
    params.set('tokens', tokens.join(','));
    if (version && parseVersionLevel(version)) {
        params.set('version', version.trim());
    }
    return getFixesTabURL().replace(/#.*$/, '') + '#bulk-search?' + params.toString();
}
function getBulkSearchRequestFromHash() {
    var hash = document.location.hash;
    if (hash.indexOf('#bulk-search?') != 0) {
        return null;
    }
    var params = new URLSearchParams(hash.substring('#bulk-search?'.length));
    var tokens = (params.get('tokens') || '').split(',').map(x => x.trim()).filter(Boolean);
    if (tokens.length == 0) {
        return null;
    }
    return {
        tokens: tokens,
        version: params.get('version'),
    };
}
// Prints only the bulk search results (the summary of tokens and the table),
// leaving out the input fields and the rest of the page.
function printBulkSearchResults() {
    var ancestors = [];
    for (var node = document.getElementById('bulk-search-results'); node && node.parentElement; node = node.parentElement) {
        ancestors.push(node.parentElement);
    }
    var cleanup = function () {
        document.body.classList.remove('bulk-search-printing');
        ancestors.forEach(ancestor => ancestor.classList.remove('bulk-search-print-ancestor'));
        window.removeEventListener('afterprint', cleanup);
    };
    ancestors.forEach(ancestor => ancestor.classList.add('bulk-search-print-ancestor'));
    document.body.classList.add('bulk-search-printing');
    window.addEventListener('afterprint', cleanup);
    window.print();
}
function generateBulkSearchContentArea(request) {
    var projectVersions = {};
    var lineVersions = {};
    var contentArea = document.createElement('div');
    contentArea.id = 'bulk-search-content';
    contentArea.style.display = 'none';
    contentArea.style.padding = '20px';
    contentArea.style.border = '1px solid #ddd';
    contentArea.style.borderRadius = '4px';
    contentArea.style.marginTop = '15px';
    contentArea.innerHTML = `
    <h3>Bulk Search</h3>
    <p>This feature was added to make it easier to see if fixes exist on patcher for various tickets (LPD, LPE, CVE), and which baselines they exist for. However, it's naive; the fix might have been added with other tokens and so even though the fix <em>exists</em>, it might require additional tokens for the build to go through, or you might fight with patcher's greedy merge algorithm all along the way.</p>
    <div style="margin-bottom: 15px;">
      <label for="bulk-tokens-input" style="font-weight: bold; display: block; margin-bottom: 5px;">
        Tickets (comma or newline separated):
      </label>
      <textarea id="bulk-tokens-input" rows="8" style="width: 100%; max-width: 600px; font-family: monospace;" placeholder="List any Jira tickets or any CVEs (experimental) you wish to check"></textarea>
    </div>
    <div style="margin-bottom: 15px; display: flex; gap: 15px; align-items: flex-end;">
      <div>
        <label for="bulk-baseline-prefix" style="font-weight: bold; display: block; margin-bottom: 5px;">
          Check Fix Status:
        </label>
        <select id="bulk-baseline-prefix" style="padding: 4px; border: 1px solid #ccc; border-radius: 4px; min-width: 150px;">
          <option value="">Loading...</option>
        </select>
      </div>
      <div id="bulk-baseline-version-container" style="display: none;">
        <label for="bulk-baseline-version" style="font-weight: bold; display: block; margin-bottom: 5px;">
          Fixed Version:
        </label>
        <select id="bulk-baseline-version" style="padding: 4px; border: 1px solid #ccc; border-radius: 4px; min-width: 150px;">
          <option value="All">All</option>
        </select>
      </div>
    </div>
    <button id="bulk-search-button" class="btn btn-primary">Submit Bulk Search</button>
    <div id="bulk-search-results" style="margin-top: 15px;">
    </div>
  `;
    var tokenListInput = contentArea.querySelector('#bulk-tokens-input');
    var prefixSelect = contentArea.querySelector('#bulk-baseline-prefix');
    const versionContainer = contentArea.querySelector('#bulk-baseline-version-container');
    const versionSelect = contentArea.querySelector('#bulk-baseline-version');
    var bulkSearchButton = contentArea.querySelector('#bulk-search-button');
    var bulkSearchResults = contentArea.querySelector('#bulk-search-results');
    prefixSelect.disabled = true;
    var projectVersionsReady = getProjectVersions().then(loadedProjectVersions => {
        projectVersions = loadedProjectVersions;
        // Group the project versions by release line, leaving out the private
        // branches since they're at the same patch level as the public ones.
        lineVersions = {};
        for (var version of Object.keys(projectVersions)) {
            var line = getVersionLine(version);
            if (line && (version.indexOf('-private') == -1)) {
                lineVersions[line] = lineVersions[line] || [];
                lineVersions[line].push(version.trim());
            }
        }
        const prefixes = Object.keys(lineVersions).sort((a, b) => getLineOrder(b) - getLineOrder(a));
        prefixSelect.innerHTML = '<option value="">All</option>';
        for (const prefix of prefixes) {
            const opt = document.createElement('option');
            opt.value = prefix;
            opt.textContent = prefix;
            prefixSelect.appendChild(opt);
        }
        prefixSelect.disabled = false;
        if (request) {
            tokenListInput.value = request.tokens.join('\n');
            var requestLevel = parseVersionLevel(request.version);
            if (requestLevel && (prefixes.indexOf(requestLevel.line) != -1)) {
                prefixSelect.value = requestLevel.line;
                populateVersionSelect(requestLevel.line);
                var versionOption = lineVersions[requestLevel.line].filter(v => parseVersionLevel(v).level == requestLevel.level)[0];
                if (versionOption) {
                    versionSelect.value = versionOption;
                }
            }
            bulkSearchButton.click();
        }
    });
    function populateVersionSelect(prefix) {
        const versions = (lineVersions[prefix] || []).slice().sort(compareProjectVersionNames);
        versionSelect.innerHTML = '<option value="All">All</option>';
        for (const v of versions) {
            const opt = document.createElement('option');
            opt.value = v;
            opt.textContent = v;
            versionSelect.appendChild(opt);
        }
        versionContainer.style.display = 'block';
    }
    prefixSelect.addEventListener('change', () => {
        const prefix = prefixSelect.value;
        if (prefix) {
            populateVersionSelect(prefix);
        }
        else {
            versionContainer.style.display = 'none';
        }
        if (tokenListInput.value.trim()) {
            bulkSearchButton.click();
        }
    });
    versionSelect.addEventListener('change', () => {
        if (tokenListInput.value.trim()) {
            bulkSearchButton.click();
        }
    });
    bulkSearchButton.addEventListener('click', async (e) => {
        await projectVersionsReady;
        var rawText = tokenListInput.value;
        var tokensSet = new Set(rawText.split(/[\n,]+/).map(t => t.trim()).filter(Boolean));
        var tokensList = Array.from(tokensSet);
        var userTokensList = tokensList;
        var securityTokensList = tokensList.filter(isSecurityToken);
        var fixTokensList = tokensList.filter(it => !isSecurityToken(it));
        var securityTokenToLPELookup = await getSecurityTokenToLPELookup(securityTokensList);
        if (securityTokensList.length > 0) {
            var securityFixTokensSet = new Set(securityTokensList.map(it => securityTokenToLPELookup[it] || []).reduce((acc, next) => acc.concat(next), []));
            tokensSet = new Set([...fixTokensList, ...securityFixTokensSet]);
            tokensList = Array.from(tokensSet);
        }
        var selectedPrefix = prefixSelect.value;
        var selectedVersion = versionSelect.value;
        var isVersionSelected = !!selectedPrefix && (selectedVersion !== 'All');
        // Changing the options re-runs the search, but everything we already
        // fetched is cached, so only show the spinner if we fetch something new.
        // The fixes with rebase conflicts only matter for a selected version.
        var fixStatuses = isVersionSelected ? [FIX_STATUS_COMPLETE, FIX_STATUS_REBASE_CONFLICT, FIX_STATUS_FAILED] : [FIX_STATUS_COMPLETE];
        var needsJira = !(getJiraSecurityStatusCacheKey(tokensList) in jiraSecurityStatusCache);
        var uncachedCount = fixStatuses
            .map(status => tokensList.filter(token => !getPatcherFixVersionsStatusCache(status)[token]).length)
            .reduce((acc, next) => acc + next, 0) + (needsJira ? 2 : 0);
        if (uncachedCount > 0) {
            addSpinner(tokensList.length * fixStatuses.length + (needsJira ? 2 : 0));
        }
        var availableFixVersions = await getAllPatcherFixVersions(tokensList, tokensSet, FIX_STATUS_COMPLETE);
        var rebaseConflictFixVersions = isVersionSelected ?
            await getAllPatcherFixVersions(tokensList, tokensSet, FIX_STATUS_REBASE_CONFLICT) : {};
        var failedFixVersions = isVersionSelected ?
            await getAllPatcherFixVersions(tokensList, tokensSet, FIX_STATUS_FAILED) : {};
        var jiraSecurityStatusRecord = {};
        if (needsJira) {
            updateSpinner(1);
        }
        jiraSecurityStatusRecord = await getCachedJiraSecurityStatusRecord(tokensList);
        if (needsJira) {
            updateSpinner(1);
        }
        // One row for each Patcher token (the token itself, or the LPE tickets
        // for a CVE or LSV ticket), along with the tokens that were entered for
        // it, in the order that they were entered.
        var patcherRows = [];
        var patcherRowsByToken = {};
        var unmatchedRows = [];
        var addPatcherRow = function (patcherToken, userToken) {
            var row = patcherRowsByToken[patcherToken];
            if (!row) {
                row = patcherRowsByToken[patcherToken] = { patcherToken: patcherToken, userTokens: [] };
                patcherRows.push(row);
            }
            if (row.userTokens.indexOf(userToken) == -1) {
                row.userTokens.push(userToken);
            }
        };
        for (var userToken of userTokensList) {
            if (!isSecurityToken(userToken)) {
                addPatcherRow(userToken, userToken);
                continue;
            }
            var securityFixes = securityTokenToLPELookup[userToken] || [];
            if (securityFixes.length == 0) {
                unmatchedRows.push(getUnmatchedRowHTML(userToken, getUnmatchedReason(userToken), isVersionSelected));
            }
            for (var lpeKey of securityFixes) {
                addPatcherRow(lpeKey, userToken);
            }
        }
        var hotfixTokens = [];
        var rebaseConflictTokens = [];
        var createFixTokens = [];
        var rowsHTML = patcherRows.map(row => {
            var patcherToken = row.patcherToken;
            var jiraStatus = jiraSecurityStatusRecord[patcherToken] || null;
            var fixVersions = availableFixVersions[patcherToken] || new Set();
            var fixStatus = {
                prefix: selectedPrefix,
                selectedVersion: selectedPrefix ? selectedVersion : 'All',
                jiraStatus: jiraStatus,
                unknownReason: null,
            };
            var resolution = isVersionSelected ? getHotfixResolution(patcherToken, jiraStatus, fixVersions, rebaseConflictFixVersions[patcherToken] || new Set(), failedFixVersions[patcherToken] || new Set(), selectedVersion, projectVersions) : null;
            if (resolution && ((resolution.type == 'available') || (resolution.type == 'rebase')) && (hotfixTokens.indexOf(patcherToken) == -1)) {
                hotfixTokens.push(patcherToken);
            }
            if (resolution && ((resolution.type == 'rebase-conflict') || (resolution.type == 'failed')) && (rebaseConflictTokens.indexOf(patcherToken) == -1)) {
                rebaseConflictTokens.push(patcherToken);
            }
            if (resolution && (resolution.type == 'create') && (createFixTokens.indexOf(patcherToken) == -1)) {
                createFixTokens.push(patcherToken);
            }
            var noFixesHTML = (fixVersions.size == 0) ? '<span class="bulk-search-status-text">no fixes in Patcher</span>' : '';
            var cveSuffix = getCVEListHTML((jiraStatus && jiraStatus.cves) || []);
            var rowClass = !resolution ? '' :
                (resolution.type == 'unneeded') ? ' class="bulk-search-row-unneeded"' :
                    ((resolution.type == 'rebase-conflict') || (resolution.type == 'failed')) ? ' class="bulk-search-row-conflict"' : '';
            return `
        <tr${rowClass}>
          <td class="bulk-search-requested">${getRequestedTokensHTML(row.userTokens)}</td>
          <td class="bulk-search-ticket"><span class="bulk-search-ticket-name">${escapeHTML(patcherToken)}</span>${cveSuffix}${noFixesHTML}</td>
          <td class="bulk-search-baselines">${getAvailableBaselinesHTML([patcherToken], fixVersions, projectVersions, fixStatus)}</td>
          ${resolution ? `<td class="bulk-search-resolution">${resolution.html}</td>` : ''}
        </tr>
      `;
        });
        var baselinesHeader = 'Available on Baselines';
        if (selectedPrefix) {
            baselinesHeader += selectedVersion === 'All' ? ` (checking ${selectedPrefix})` : ` (checking ${selectedVersion})`;
        }
        var hotfixTokensHTML = '';
        if (isVersionSelected) {
            hotfixTokensHTML = [
                getHotfixTokensSectionHTML('Tickets that we included in the new build without a rebase conflict', hotfixTokens),
                getHotfixTokensSectionHTML('Tickets where the fixes on an earlier baseline failed to auto-rebase', rebaseConflictTokens),
                getHotfixTokensSectionHTML('Tickets not yet available on a baseline we can have patcher auto-rebase', createFixTokens),
            ].join('');
        }
        bulkSearchResults.innerHTML = `
      <div class="bulk-search-print"><a href="#" class="bulk-search-print-link">Print results</a></div>
      ${hotfixTokensHTML}
      ${getBulkSearchLegendHTML()}
      <table class="bulk-search-table">
        <thead>
          <tr>
            <th class="bulk-search-requested">Requested</th>
            <th class="bulk-search-ticket">Patcher Token</th>
            <th class="bulk-search-baselines">${baselinesHeader}</th>
            ${isVersionSelected ? `<th class="bulk-search-resolution">Hotfix for ${escapeHTML(selectedVersion)}</th>` : ''}
          </tr>
        </thead>
        <tbody>
          ${unmatchedRows.concat(rowsHTML).join('')}
        </tbody>
      </table>
    `;
        var printLink = bulkSearchResults.querySelector('.bulk-search-print-link');
        printLink.addEventListener('click', (e) => {
            e.preventDefault();
            printBulkSearchResults();
        });
        removeSpinner();
    });
    contentArea.style.display = 'block';
    return contentArea;
}
function addBulkSearchTab() {
    var navTabs = document.querySelector('ul.nav.nav-tabs');
    if (!navTabs.parentElement) {
        return;
    }
    var navTabsParent = navTabs.parentElement;
    var bulkTab = document.createElement('li');
    bulkTab.id = 'bulk-search-tab';
    bulkTab.innerHTML = `<a href="#bulk-search">Bulk Search</a>`;
    navTabs.appendChild(bulkTab);
    var activateBulkSearchTab = function (request) {
        var contentArea = generateBulkSearchContentArea(request);
        Array.from(navTabs.children).forEach(li => li.classList.remove('active'));
        bulkTab.classList.add('active');
        Array.from(navTabsParent.children).forEach(child => {
            if (child !== navTabs) {
                navTabsParent.removeChild(child);
            }
        });
        navTabsParent.appendChild(contentArea);
    };
    bulkTab.addEventListener('click', (e) => {
        e.preventDefault();
        activateBulkSearchTab(null);
    });
    var request = getBulkSearchRequestFromHash();
    if (request) {
        activateBulkSearchTab(request);
    }
}
/**
 * Suspends Liferay.Poller once it becomes available, so that the page
 * stops making periodic background requests to the server.
 */
function suspendLiferayPoller() {
    var pollerSuspendInterval = setInterval(function () {
        // Read from unsafeWindow on every check rather than using the cached
        // Liferay variable, since Liferay.Poller might be added later.
        var liferay = unsafeWindow.Liferay;
        if (!liferay || !liferay.Poller) {
            return;
        }
        clearInterval(pollerSuspendInterval);
        liferay.Poller.suspend();
    }, 1000);
}
// Run all the changes we need to the page.
suspendLiferayPoller();
var applyPatcherCustomizations = function () {
    removeEmptyGetFormFields();
    setNoReferrerPolicy();
    addNoReferrerToGetForms();
    addNoReferrerToPaginationLinks();
    highlightAnalysisNeededBuilds();
    if ((document.location.pathname.indexOf('/-/osb_patcher/fixes/create') != -1) ||
        (document.location.pathname.indexOf('/-/osb_patcher/builds/create') != -1)) {
        Liferay.on('projectVersionIdReady', updateFromQueryString);
    }
    var activeTab = document.querySelector('.tab.active');
    var activeTabName = activeTab ? (activeTab.textContent || '').trim() : '';
    if (activeTabName && (activeTabName != 'QA Builds')) {
        rearrangeColumns();
        replaceJenkinsLinks();
        replacePopupWindowLinks();
        replaceHotfixLink('debug');
        replaceHotfixLink('hotfix');
        replaceHotfixLink('ignore');
        replaceHotfixLink('official');
        replaceHotfixLink('sourceZip');
        replaceReadOnlySelect('type', null, null);
        replaceBranchName();
        replaceFixes();
        replaceBuild();
        replaceLesaLink('lesaTicket');
        replaceLesaLink('supportTicket');
        replaceDate('createDate');
        replaceDate('modifiedDate');
        replaceDate('statusDate');
        addProductVersionFilter();
        addEngineerComments();
        updatePreviousBuildsContent();
        enhanceSearchToggles();
        if (document.location.pathname.indexOf('/create') == -1) {
            addFilterColumnLinks();
        }
        if (activeTabName == 'Fixes') {
            addKeywordsProjectVersionFilter();
        }
    }
    if (activeTabName) {
        addBulkSearchTab();
    }
    // Runs after addProductVersionFilter, since on the create fix page
    // that function clones the same patcherProjectVersionIdFilter
    // template this sorts, and the clone must be sorted by that function.
    sortProjectVersionIdFilterSelects();
    compareBuildFixes();
    layoutFormRows();
    new MutationObserver(debounce(layoutFormRows, 100)).observe(document.body, {
        childList: true,
        subtree: true,
    });
};
if (exportFunction) {
    applyPatcherCustomizations = exportFunction(applyPatcherCustomizations, window);
}
AUI().ready(applyPatcherCustomizations);
