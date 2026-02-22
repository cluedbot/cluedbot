#!/bin/bash
# CluedBot — Stop hook
# Reminds Claude of the user's learning level at session end
# Uses decision:block (once) to ask Claude to summarize what it taught

PROFILE="$HOME/.cluedbot/profile.json"

# Read stdin (Claude Code passes JSON with session info)
INPUT=$(cat)

# CRITICAL: Prevent infinite loop — if we already triggered once, let Claude stop
STOP_HOOK_ACTIVE=$(echo "$INPUT" | grep -o '"stop_hook_active" *: *true' | head -1)
if [ -n "$STOP_HOOK_ACTIVE" ]; then
  exit 0
fi

# If no profile, let Claude stop normally
if [ ! -f "$PROFILE" ]; then
  exit 0
fi

# Read the profile
LEVEL=$(echo "" | node -e "
  const p = require('$PROFILE');
  process.stdout.write(p.level || 'training-wheels');
" 2>/dev/null)

# Count concepts by status using node for accuracy
COUNTS=$(node -e "
  const p = require('$PROFILE');
  const c = p.concepts || {};
  const counts = { new: 0, seen: 0, understood: 0, mastered: 0 };
  for (const v of Object.values(c)) { if (counts[v] !== undefined) counts[v]++; }
  console.log(JSON.stringify(counts));
" 2>/dev/null)

if [ -z "$COUNTS" ]; then
  exit 0
fi

NEW_COUNT=$(echo "$COUNTS" | grep -o '"new":[0-9]*' | cut -d: -f2)
SEEN_COUNT=$(echo "$COUNTS" | grep -o '"seen":[0-9]*' | cut -d: -f2)
UNDERSTOOD_COUNT=$(echo "$COUNTS" | grep -o '"understood":[0-9]*' | cut -d: -f2)
MASTERED_COUNT=$(echo "$COUNTS" | grep -o '"mastered":[0-9]*' | cut -d: -f2)

# Only block if there are concepts that were "seen" but not yet explained
if [ "${SEEN_COUNT:-0}" -gt 0 ] 2>/dev/null; then
  cat <<EOF
{
  "decision": "block",
  "reason": "CluedBot: Before wrapping up, please give a brief summary of what we built and what concepts were introduced this session. The user is at '${LEVEL}' level. Concept stats — mastered: ${MASTERED_COUNT:-0}, understood: ${UNDERSTOOD_COUNT:-0}, seen: ${SEEN_COUNT:-0}, new: ${NEW_COUNT:-0}. Update ~/.cluedbot/profile.json to mark any 'seen' concepts as 'understood' if you explained them."
}
EOF
else
  exit 0
fi
