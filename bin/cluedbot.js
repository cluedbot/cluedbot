#!/usr/bin/env node

const command = process.argv[2];

switch (command) {
  case 'uninstall':
    require('../lib/uninstall.js')();
    break;
  case 'status':
    require('../lib/status.js')();
    break;
  case 'level': {
    const newLevel = process.argv[3];
    if (!newLevel) {
      console.log('\nUsage: cluedbot level <training-wheels|two-wheels|wheelies>\n');
      process.exit(1);
    }
    require('../lib/level.js')(newLevel);
    break;
  }
  case 'reset':
    require('../lib/reset.js')();
    break;
  case 'feedback':
  case 'notes':
    require('../lib/feedback.js')(process.argv.slice(3));
    break;
  case 'help':
  case '--help':
  case '-h':
    console.log(`
CluedBot — Learn what AI coding tools are actually doing

Commands:
  cluedbot              Install CluedBot into Claude Code
  cluedbot status       View your learning dashboard
  cluedbot level <lvl>  Set level: training-wheels, two-wheels, wheelies
  cluedbot reset        Reset your learning progress
  cluedbot feedback     View feedback notes
  cluedbot feedback <msg>  Leave a quick note
  cluedbot uninstall    Remove CluedBot from Claude Code
  cluedbot help         Show this help message
`);
    break;
  default:
    // Default action is install
    require('../lib/install.js')();
}
