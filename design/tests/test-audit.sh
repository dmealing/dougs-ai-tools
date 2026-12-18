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
check "a pure black page is refused" output_has '^FAIL - dark: page is not pure white or pure black'
check "a pure white page is refused" output_has '^FAIL - light: page is not pure white or pure black'
check "pure white text is refused" output_has '^FAIL - dark: text is not pure black or white'
check "faint secondary text is refused" output_has '^FAIL - dark: muted on page'
check "white text on a bright accent is refused" output_has '^FAIL - dark: on-accent on accent'
check "a bright accent on a white page is refused" output_has '^FAIL - light: accent on page'

# Any page colour is allowed now: tinted, saturated, mid-tone or dark.
sed -e 's/#F9F3DC/#FCFCFC/' -e 's/#0F1D12/#3C3C3C/' "$skill_dir/design-file.md" >"$work/plain-page.md"
palette_status "$work/plain-page.md"
check "a near-white page with bands still passes" [ "$status" -eq 0 ]
palette_status "$skill_dir/design-file.md"
check "a tinted page is accepted" output_has '^ok   - light: page is not pure white or pure black'
check "a band is checked with its own text colour" output_has '^ok   - light: on-band-1 on band-1'
check "an extra accent is checked with its own text colour" output_has '^ok   - dark: on-accent-3 on accent-3'
check "a palette with bands gets no note about a white page" sh -c "! grep -q '^note' '$work/out'"

# Bands and extra accents.
# The single quotes hold a pattern with backticks, not a shell expansion.
# shellcheck disable=SC2016
sed -e 's/| `on-band-2` | `#132416`/| `on-band-2` | `#F9F3DC`/' "$skill_dir/design-file.md" >"$work/pale-on-band.md"
palette_status "$work/pale-on-band.md"
check "pale text on a pale band is refused" output_has '^FAIL - light: on-band-2 on band-2'
# The single quotes hold a pattern with backticks, not a shell expansion.
# shellcheck disable=SC2016
grep -v '`on-band-3`' "$skill_dir/design-file.md" >"$work/band-without-text.md"
palette_status "$work/band-without-text.md"
check "a band with no text colour is refused" output_has '^FAIL - light: band-3 has no on-band-3 for its text'
check "and exits 1" [ "$status" -eq 1 ]

# A white page with no bands passes, with a note that it is not the default.
palette_status "$here/fixtures/white-palette.md"
check "a white page with no bands is not a failure" [ "$status" -eq 0 ]
check "but it is noted" output_has '^note - light: page #FAFAFA is white or grey-white'

# One theme: a table with a single colour column.
palette_status "$here/fixtures/one-theme-palette.md"
check "a single-theme palette is checked" [ "$status" -eq 0 ]
check "its one theme is named from the page colour" output_has '^ok   - dark: text on page'
check "no second theme is invented" sh -c "! grep -q 'light:' '$work/out'"

# Every palette family the skill ships passes its own check.
families=$(sed -n 's/^### //p' "$skill_dir/palettes.md")
check "the skill ships twelve palettes" [ "$(printf '%s\n' "$families" | wc -l | tr -d ' ')" -eq 12 ]
printf '%s\n' "$families" >"$work/families"
while IFS= read -r family; do
	node "$skill_dir/check-palette.js" "$skill_dir/palettes.md" "$family" >"$work/out" 2>&1
	check "the $family palette passes" [ "$?" -eq 0 ]
	check "the $family palette has four bands" output_has ': on-band-4 on band-4'
done <"$work/families"
node "$skill_dir/check-palette.js" "$skill_dir/palettes.md" "No such palette" >"$work/out" 2>&1
check "a heading that is not in the file exits 2" [ "$?" -eq 2 ]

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
