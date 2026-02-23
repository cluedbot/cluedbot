const fs = require('fs');
const path = require('path');
const os = require('os');
const { LEVELS } = require('./defaults');

module.exports = function status() {
  const cluedBotDir = path.join(os.homedir(), '.cluedbot');
  const profilePath = path.join(cluedBotDir, 'profile.json');
  const logPath = path.join(cluedBotDir, 'log.jsonl');

  if (!fs.existsSync(profilePath)) {
    console.log('\n  CluedBot is not installed. Run `npx cluedbot` to install.\n');
    process.exit(1);
  }

  const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));

  // Count sessions from log
  let sessionCount = profile.sessions || 0;
  if (fs.existsSync(logPath)) {
    const logContent = fs.readFileSync(logPath, 'utf8').trim();
    if (logContent) {
      const lines = logContent.split('\n');
      sessionCount = Math.max(sessionCount, lines.length > 0 ? Math.ceil(lines.length / 20) : 0);
    }
  }

  // Count concepts by status
  const counts = { new: [], seen: [], understood: [], mastered: [] };
  for (const [concept, status] of Object.entries(profile.concepts || {})) {
    if (counts[status]) {
      counts[status].push(concept);
    }
  }

  const totalConcepts = Object.keys(profile.concepts || {}).length;
  const masteredCount = counts.mastered.length;
  const understoodCount = counts.understood.length;
  const knownCount = masteredCount + understoodCount;
  const progressPercent = totalConcepts > 0 ? Math.round((knownCount / totalConcepts) * 100) : 0;

  const levelInfo = LEVELS[profile.level] || LEVELS['training-wheels'];
  const nextLevel = profile.level === 'training-wheels' ? 'two-wheels'
    : profile.level === 'two-wheels' ? 'wheelies' : null;
  const nextLevelInfo = nextLevel ? LEVELS[nextLevel] : null;
  const nextThreshold = nextLevelInfo ? Math.round(nextLevelInfo.threshold * 100) : null;

  // Build bar helper
  function bar(count, max, width) {
    const filled = max > 0 ? Math.round((count / max) * width) : 0;
    return '\u2588'.repeat(filled) + '\u2591'.repeat(width - filled);
  }

  function truncateList(arr) {
    const joined = arr.slice(0, 5).join(', ');
    if (arr.length > 5) return joined + '...';
    return joined;
  }

  const barWidth = 20;

  // Show intake info if available
  const intake = profile.intake;

  console.log(`
  CluedBot Learning Dashboard
  ===========================`);

  if (intake) {
    console.log(`  Building: ${intake.building || 'Not set'}`);
    console.log(`  Goal: ${intake.goal || 'Not set'}`);
    console.log(`  Experience: ${intake.experience || 'Not set'}`);
    console.log('');
  }

  console.log(`  Current Level: ${levelInfo.name}
  Sessions: ${sessionCount}  |  Concepts: ${totalConcepts}

  Mastered (${counts.mastered.length}):    ${bar(counts.mastered.length, totalConcepts, barWidth)}  ${truncateList(counts.mastered)}
  Understood (${counts.understood.length}): ${bar(counts.understood.length, totalConcepts, barWidth)}  ${truncateList(counts.understood)}
  Seen (${counts.seen.length}):       ${bar(counts.seen.length, totalConcepts, barWidth)}  ${truncateList(counts.seen)}
  New (${counts.new.length}):        ${bar(counts.new.length, totalConcepts, barWidth)}  ${truncateList(counts.new)}
`);

  if (nextLevel && nextThreshold !== null) {
    console.log(`  Progress: ${progressPercent}% toward ${LEVELS[nextLevel].name} (need ${nextThreshold}%)`);
  } else {
    console.log(`  You've reached the highest level — Wheelies!`);
  }
  console.log('');
};
