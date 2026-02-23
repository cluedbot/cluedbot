const fs = require('fs');
const path = require('path');
const os = require('os');

module.exports = function feedback(args) {
  const feedbackPath = path.join(os.homedir(), '.cluedbot', 'feedback.md');

  if (!fs.existsSync(path.join(os.homedir(), '.cluedbot'))) {
    console.log('\n  CluedBot is not installed. Run `npx cluedbot` to install.\n');
    process.exit(1);
  }

  // If no args, display existing feedback
  if (args.length === 0) {
    if (!fs.existsSync(feedbackPath) || fs.readFileSync(feedbackPath, 'utf8').trim() === '') {
      console.log('\n  No feedback notes yet.');
      console.log('  Leave one: cluedbot feedback "your note here"');
      console.log('  Or tell Claude: "leave a note for CluedBot feedback"\n');
      return;
    }
    console.log('\n  CluedBot Feedback Notes');
    console.log('  ======================\n');
    console.log(fs.readFileSync(feedbackPath, 'utf8'));
    return;
  }

  // Append a new note
  const note = args.join(' ');
  const timestamp = new Date().toLocaleString();
  const entry = `### ${timestamp}\n${note}\n\n`;

  fs.appendFileSync(feedbackPath, entry);
  console.log(`\n  Note saved to ~/.cluedbot/feedback.md\n`);
};
