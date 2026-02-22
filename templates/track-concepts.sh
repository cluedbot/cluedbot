#!/bin/bash
# CluedBot — PostToolUse hook
# Logs tool usage to ~/.cluedbot/log.jsonl for tracking learning sessions
# Runs async, non-blocking — exits silently

LOG_FILE="$HOME/.cluedbot/log.jsonl"

# Ensure log dir exists
if [ ! -d "$HOME/.cluedbot" ]; then
  exit 0
fi

# Read tool call JSON from stdin
INPUT=$(cat)

# Extract tool_name using node for reliable JSON parsing (falls back to grep)
TOOL_NAME=$(echo "$INPUT" | node -e "
  let d = '';
  process.stdin.on('data', c => d += c);
  process.stdin.on('end', () => {
    try { process.stdout.write(JSON.parse(d).tool_name || ''); }
    catch(e) { process.stdout.write(''); }
  });
" 2>/dev/null)

# Fallback to grep if node isn't available or fails
if [ -z "$TOOL_NAME" ]; then
  TOOL_NAME=$(echo "$INPUT" | grep -oE '"tool_name" *: *"[^"]*"' | head -1 | sed 's/.*: *"//;s/"//')
fi

TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

# Append to log if we have a tool name
if [ -n "$TOOL_NAME" ]; then
  echo "{\"timestamp\":\"$TIMESTAMP\",\"tool\":\"$TOOL_NAME\"}" >> "$LOG_FILE" 2>/dev/null
fi

exit 0
