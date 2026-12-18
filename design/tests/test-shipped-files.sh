#!/bin/sh
# Checks on the files the design sub-project ships:
#   1. none of them contains an absolute home-directory path;
#   2. the shell avoids constructs that stock macOS lacks, and constructs POSIX
#      sh lacks;
#   3. the plugin manifest, the marketplace entry and the skill agree on names;
#   4. the installer installs every file in the skill folder, and the skill
#      points only at files that are shipped;
#   5. the skill's front matter sets no model and pre-approves no tools, and the
#      skill stays short.
#
# Run: sh design/tests/test-shipped-files.sh

set -u

here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)
root=$(dirname -- "$here")
repo=$(dirname -- "$root")
skill_dir="$root/skills/design"
skill="$skill_dir/SKILL.md"

# shellcheck source=/dev/null
. "$repo/lib/test-helpers.sh"
# shellcheck source=/dev/null
. "$repo/lib/shipped-file-checks.sh"

# --- 1. no absolute home path ------------------------------------------------
check_no_home_path "$root" "$repo/lib" "$repo/tests" "$repo/README.md" "$repo/.claude-plugin"
check_claude_code_only "$root" "$repo/README.md" "$repo/.claude-plugin"
backups=$(find "$root" -name '*.bak*' -o -name '*.orig' -o -name '*~' 2>/dev/null)
check "no backup or scratch file is shipped" [ -z "$backups" ]

# --- 2. portable shell -------------------------------------------------------
check_portable_shell "$skill" "$root/install.sh"
check_posix_shell "$root/install.sh"
check "install.sh is executable" [ -x "$root/install.sh" ]

# --- 3. names line up --------------------------------------------------------
check_plugin_names design "$root" "$repo"

# --- 4. what is installed is what is shipped ---------------------------------
shipped=$(find "$skill_dir" -type f | sed "s|^$skill_dir/||" | sort | tr '\n' ' ' | sed 's/ $//')
for list_holder in "$root/install.sh" "$here/test-install.sh"; do
	listed=$(sed -n "s/^[[:space:]]*skill_files='\(.*\)'$/\1/p" "$list_holder" | tr ' ' '\n' | sort | tr '\n' ' ' | sed 's/ $//')
	check "$(basename -- "$list_holder") lists every file in the skill folder" [ "$listed" = "$shipped" ]
done
# The single quotes hold a pattern for grep, not a shell expansion.
# shellcheck disable=SC2016
pointed_files=$(grep -oh '\${CLAUDE_SKILL_DIR}/[A-Za-z0-9._-]*' "$skill_dir"/*.md | sed 's|.*/||' | sort -u)
check "the skill points at its reference files" [ -n "$pointed_files" ]
for pointed in $pointed_files; do
	check "the skill points at a shipped file: $pointed" [ -f "$skill_dir/$pointed" ]
done
for reference in systems.md palettes.md design-file.md brief.md audit.js check-palette.js; do
	check "SKILL.md points at $reference" grep -qF "\${CLAUDE_SKILL_DIR}/$reference" "$skill"
done

# --- 5. the skill front matter -------------------------------------------
front_matter=$(awk 'NR == 1 && $0 == "---" { inside = 1; next } inside && $0 == "---" { exit } inside' "$skill")
if printf '%s\n' "$front_matter" | grep -q '^model:'; then
	fail "the skill sets a model itself"
else
	pass "the skill sets no model itself: the user chooses"
fi
if printf '%s\n' "$front_matter" | grep -q '^allowed-tools:'; then
	fail "the skill pre-approves tools"
else
	pass "the skill pre-approves no tools"
fi
check "the skill is under 200 lines" [ "$(wc -l <"$skill" | tr -d ' ')" -lt 200 ]

# --- 6. the base skill -------------------------------------------------------
# The skill is a layer on Anthropic's frontend-design skill: it must say to load
# that first, link to its source, and not carry a copy of it.
# The single quotes hold a pattern with backticks, not a shell expansion.
# shellcheck disable=SC2016
check "the skill tells the agent to load frontend-design first" grep -q 'load Anthropic.s `frontend-design` skill' "$skill"
check "the skill links to the base skill's source" grep -qF 'https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md' "$skill"
# The single quotes hold a pattern with backticks, not a shell expansion.
# shellcheck disable=SC2016
check "the brief template tells the receiver to load the base skill" grep -q 'Load Anthropic.s `frontend-design` skill first' "$skill_dir/brief.md"
check "the README credits the base skill" grep -qF 'https://github.com/anthropics/skills' "$root/README.md"


finish shipped-file
