#!/bin/sh
# Tests for the two scripts the skill ships:
#   audit.js          run against a hand-built fake page, so no browser is needed;
#   check-palette.js  run against the example design file, a palette that breaks
#                     the rules and a file with no palette.
#
# Both need node. Without it the tests are skipped, not failed.
#
# Run: sh design/tests/test-audit.sh

set -u

here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)
root=$(dirname -- "$here")
repo=$(dirname -- "$root")
skill_dir="$root/skills/design"

# shellcheck source=/dev/null
. "$repo/lib/test-helpers.sh"

if ! command -v node >/dev/null 2>&1; then
	printf 'skip - node not found; audit.js and check-palette.js not run\n'
	finish audit
	exit 0
fi

# --- audit.js ----------------------------------------------------------------
if node "$here/audit-fixture.js" "$skill_dir/audit.js"; then
	pass "audit.js measures the fixture page as expected"
else
	fail "audit.js does not measure the fixture page as expected"
fi

# --- check-palette.js --------------------------------------------------------
work=$(mktemp -d "${TMPDIR:-/tmp}/design-audit-test.XXXXXX") || exit 1
trap 'rm -rf "$work"' EXIT INT TERM

# palette_status <file>: sets $status and writes $work/out.
palette_status() {
	node "$skill_dir/check-palette.js" "$1" >"$work/out" 2>&1
	status=$?
}
output_has() { grep -q -- "$1" "$work/out"; }

palette_status "$skill_dir/design-file.md"
check "the example design file passes its own palette rules" [ "$status" -eq 0 ]
check "a passing palette is reported as passing" output_has '^palette passes$'
check "both themes are checked" output_has '^ok   - dark: text on surface'
check "the light theme is checked too" output_has '^ok   - light: text on surface'

palette_status "$here/fixtures/bad-palette.md"
check "a palette that breaks the rules exits 1" [ "$status" -eq 1 ]
check "a pure black page is refused" output_has '^FAIL - dark: page lightness'
check "a pure white page is refused" output_has '^FAIL - light: page lightness'
check "pure white text is refused" output_has '^FAIL - dark: text is not pure black or white'
check "faint secondary text is refused" output_has '^FAIL - dark: muted on page'
check "white text on a bright accent is refused" output_has '^FAIL - dark: on-accent on accent'
check "a bright accent on a white page is refused" output_has '^FAIL - light: accent on page'

sed -e 's/#F5F4EF/#FCFCFC/' -e 's/#1C1D1A/#3C3C3C/' "$skill_dir/design-file.md" >"$work/bright-page.md"
palette_status "$work/bright-page.md"
check "a dark page above L* 16 is refused" output_has '^FAIL - dark: page lightness L\* 25.3 is between 10 and 16'
check "a light page above L* 98 is refused" output_has '^FAIL - light: page lightness L\* 99 is between 93 and 98'
palette_status "$skill_dir/design-file.md"
check "a dark page at L* 10.6 is accepted" output_has '^ok   - dark: page lightness L\* 10.6 is between 10 and 16'
check "a light page at L* 96 is accepted" output_has '^ok   - light: page lightness L\* 96.1 is between 93 and 98'

palette_status "$here/fixtures/no-palette.md"
check "a file with no palette table exits 2" [ "$status" -eq 2 ]
check "a file with no palette table says which tokens are missing" output_has 'no palette table with these tokens: page'

palette_status "$work/missing.md"
check "a file that does not exist exits 2" [ "$status" -eq 2 ]

node "$skill_dir/check-palette.js" >"$work/out" 2>&1
status=$?
check "no argument exits 2 with a usage line" [ "$status" -eq 2 ]
check "the usage line names the argument" output_has 'usage: node check-palette.js'

finish audit
