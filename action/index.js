const { exec } = require('child_process');
const core = require('@actions/core');

const input = core.getInput('input');
exec(`echo ${input}`);
