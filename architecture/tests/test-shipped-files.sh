#!/bin/sh
# Checks on the files the architecture sub-project ships:
#   1. none of them contains an absolute home-directory path;
#   2. the shell is POSIX and avoids constructs stock macOS lacks;
#   3. the plugin manifest, the marketplace entry and the skill agree on names;
#   4. the installer installs every file in the skill folder, and the skill
#      points only at files that are shipped;
#   5. the front matter sets no model and pre-approves no tools, and the main
#      file stays short;
#   6. all 19 patterns are asked about in SKILL.md and explained in patterns.md,
#      each with when, when not, an example and a source link.
#
# Run: sh architecture/tests/test-shipped-files.sh

set -u

here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)
root=$(dirname -- "$here")
repo=$(dirname -- "$root")
skill_dir="$root/skills/architecture"
skill="$skill_dir/SKILL.md"
patterns="$skill_dir/patterns.md"

# shellcheck source=/dev/null
. "$repo/lib/test-helpers.sh"
# shellcheck source=/dev/null
. "$repo/lib/shipped-file-checks.sh"

# --- 1. no absolute home path ------------------------------------------------
check_no_home_path "$root" "$repo/README.md" "$repo/.claude-plugin"
check_claude_code_only "$root" "$repo/README.md" "$repo/.claude-plugin"

# --- 2. portable shell -------------------------------------------------------
check_portable_shell "$root/install.sh"
check_posix_shell "$root/install.sh"
check "install.sh is executable" [ -x "$root/install.sh" ]

# --- 3. names line up --------------------------------------------------------
check_plugin_names architecture "$root" "$repo"

# --- 4. what is installed is what is shipped ---------------------------------
shipped=$(find "$skill_dir" -type f | sed "s|^$skill_dir/||" | sort | tr '\n' ' ' | sed 's/ $//')
for list_holder in "$root/install.sh" "$here/test-install.sh"; do
	listed=$(sed -n "s/^[[:space:]]*skill_files='\(.*\)'$/\1/p" "$list_holder" | tr ' ' '\n' | sort | tr '\n' ' ' | sed 's/ $//')
	check "$(basename -- "$list_holder") lists every file in the skill folder" [ "$listed" = "$shipped" ]
done
# The single quotes hold a pattern for grep, not a shell expansion.
# shellcheck disable=SC2016
check "SKILL.md points at patterns.md" grep -qF '${CLAUDE_SKILL_DIR}/patterns.md' "$skill"

# --- 5. the skill front matter and size --------------------------------------
front_matter=$(awk 'NR == 1 && $0 == "---" { inside = 1; next } inside && $0 == "---" { exit } inside' "$skill")
if printf '%s\n' "$front_matter" | grep -qE '^(model|allowed-tools):'; then
	fail "the skill sets a model or pre-approves tools"
else
	pass "the skill sets no model and pre-approves no tools"
fi
words=$(wc -w <"$skill" | tr -d ' ')
check "SKILL.md is at most 1,000 words, so an agent reads all of it (it has $words)" [ "$words" -le 1000 ]

# --- 6. all 19 patterns ------------------------------------------------------
check "patterns.md has 19 patterns" [ "$(grep -c '^## P[0-9]*\. ' "$patterns")" -eq 19 ]
entry_has() { printf '%s\n' "$entry" | grep -qF -- "$1"; }
entry_links() { printf '%s\n' "$entry" | grep -F -- '- **Source:**' | grep -qE '\]\(https?://'; }
number=1
while [ "$number" -le 19 ]; do
	check "SKILL.md asks about P$number" grep -qE "^[0-9]+\. .*\(P$number\)" "$skill"
	entry=$(awk -v heading="## P$number." 'index($0, heading " ") == 1 { inside = 1; next } /^## / { inside = 0 } inside' "$patterns")
	for part in 'When:' 'Not:' 'Example:' 'Source:'; do
		check "P$number has: $part" entry_has "- **$part**"
	done
	check "P$number links to a public source" entry_links
	number=$((number + 1))
done
check "SKILL.md asks for a build order and a trial" grep -qE "^[0-9]+\. In what order is it built.* trial" "$skill"

finish shipped-file
