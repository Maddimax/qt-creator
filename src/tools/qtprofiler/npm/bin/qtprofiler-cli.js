#!/usr/bin/env node
// Copyright (C) 2026 The Qt Company Ltd.
// SPDX-License-Identifier: LicenseRef-Qt-Commercial OR GPL-3.0-only WITH Qt-GPL-exception-1.0

'use strict';

const { spawn } = require('child_process');
const { cliPath } = require('..');

const executable = cliPath();
if (!executable) {
    console.error(`qtprofiler-cli is not available for ${process.platform}-${process.arch}.`);
    process.exit(1);
}

const child = spawn(executable, process.argv.slice(2), { stdio: 'inherit' });
child.on('error', error => {
    console.error(`Cannot run ${executable}: ${error.message}`);
    process.exit(1);
});
child.on('exit', (code, signal) => {
    if (signal)
        process.kill(process.pid, signal);
    else
        process.exit(code);
});
