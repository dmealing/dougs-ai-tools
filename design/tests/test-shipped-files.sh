#!/bin/sh
# Checks on the files the design sub-project ships:
#   1. none of them contains an absolute home-directory path;
#   2. the shell avoids constructs that stock macOS lacks, and constructs POSIX
#      sh lacks;
#   3. the plugin manifest, the marketplace entry and the skill agree on names;
#   4. the installer installs every file in the skill folder, and the skill
#      points only at files that are shipped;
#   5. the skill, its reference files and the READMEs say what they must.
#
# Run: sh design/tests/test-shipped-files.sh

# The single quotes hold text that grep reads, not shell expansions.
# shellcheck disable=SC2016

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
pointed_files=$(grep -oh '\${CLAUDE_SKILL_DIR}/[A-Za-z0-9._-]*' "$skill_dir"/*.md | sed 's|.*/||' | sort -u)
check "the skill points at its reference files" [ -n "$pointed_files" ]
for pointed in $pointed_files; do
	check "the skill points at a shipped file: $pointed" [ -f "$skill_dir/$pointed" ]
done
for reference in types.md design-file.md brief.md audit.js check-palette.js; do
	check "SKILL.md points at $reference" grep -qF "\${CLAUDE_SKILL_DIR}/$reference" "$skill"
done

# --- 5. the text says what it must -------------------------------------------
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
check "the skill recommends Claude Fable" grep -q 'recommended model is Claude Fable' "$skill"
check "the skill says how to switch model" grep -qF '/model fable' "$skill"
check "the skill never switches model by itself" grep -q 'Never switch models yourself' "$skill"
check "the skill reads DESIGN.md from the repository root" grep -q '`DESIGN.md` at the repository root' "$skill"
check "the skill says the design file overrides the type biases" grep -q 'overrides the application-type biases' "$skill"
check "the skill keeps floors a design file cannot lower" grep -q 'Floors that a design file cannot lower' "$skill"
check "the skill carries a list of defaults to avoid" grep -q '^## 3. Defaults to avoid' "$skill"
check "the skill names the audit targets" grep -q '^| Distinct font sizes | 6 or fewer |' "$skill"
for token in page surface raised line text muted accent accent-text on-accent accent-soft positive notice negative; do
	check "SKILL.md names the token $token" grep -qF "\`$token\`" "$skill"
	check "design-file.md defines the token $token" grep -q "^| \`$token\` | [A-Z]" "$skill_dir/design-file.md"
done
for type in 'Game' 'Consumer app' 'Marketing site' 'Developer tool and docs' 'Dashboard and admin' 'Content and reading' 'Commerce and booking' 'Ambient display'; do
	check "types.md has a section for: $type" grep -qx "## $type" "$skill_dir/types.md"
	check "types.md lists it in the summary table: $type" grep -q "^| $type |" "$skill_dir/types.md"
done
for section in 'Application type' 'Personality' 'Palette' 'Accent' 'Type' 'Density and layout' 'Shape' 'Imagery and icons' 'Motion' 'Never' 'Brief block'; do
	check "design-file.md documents the section: $section" grep -q "^| \`## $section\` |" "$skill_dir/design-file.md"
	check "the example design file has the section: $section" grep -qx "## $section" "$skill_dir/design-file.md"
done
for part in 'What this is' 'Audience and moment' 'One focal point' 'Hard constraints' 'Directions to explore' 'Sizes to render' 'Data' 'Process' 'Out of scope'; do
	check "the brief template has the part: $part" grep -qx "## $part" "$skill_dir/brief.md"
done

check "the README labels the tool experimental" grep -qi 'experimental' "$root/README.md"
check "the README says Fable costs more" grep -q 'costs more' "$root/README.md"
check "the README names the design file" grep -q 'DESIGN.md' "$root/README.md"
check "the manifest description says experimental" grep -q '"description": "Experimental' "$root/.claude-plugin/plugin.json"
check "the repository README lists the tool" grep -qF '| [design](design/) |' "$repo/README.md"
check "the repository README gives the install line" grep -qF 'claude plugin install design@dougs-ai-tools' "$repo/README.md"

finish shipped-file
