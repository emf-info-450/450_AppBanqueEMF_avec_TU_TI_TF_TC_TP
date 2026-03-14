#!/usr/bin/env node

/**
 * Conformité: signale l'utilisation de `let` ou `var` sous ./src
 * afin d'encourager l'usage de `const`.
 */

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SRC_DIR = path.resolve(__dirname, '../src');
const VALID_EXTENSIONS = new Set([
    '.js',
    '.mjs',
    '.cjs',
    '.ts',
    '.jsx',
    '.tsx',
]);

const VAR_REGEX = /\b(let|var)\s+[A-Za-z_$][\w$]*/g;

async function collectSourceFiles(dir, acc = []) {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            await collectSourceFiles(fullPath, acc);
            continue;
        }

        if (VALID_EXTENSIONS.has(path.extname(entry.name))) {
            acc.push(fullPath);
        }
    }

    return acc;
}

async function detectWarnings(file) {
    const content = await readFile(file, 'utf8');
    const lines = content.split(/\r?\n/);
    const warnings = [];

    lines.forEach((line, idx) => {
        const withoutStrings = line.replace(/(["'`]).*?\1/g, ''); // crude removal
        const matches = withoutStrings.match(VAR_REGEX);

        if (matches) {
            warnings.push({
                file,
                line: idx + 1,
                code: line.trim(),
                keyword: matches[0].split(/\s+/)[0],
            });
        }
    });

    return warnings;
}

async function main() {
    const files = await collectSourceFiles(SRC_DIR);
    const results = [];

    for (const file of files) {
        const fileWarnings = await detectWarnings(file);
        results.push(...fileWarnings);
    }

    if (!results.length) {
        console.log('C-01 : ✅  Aucun `let` ou `var` détecté sous ./src.');
        return;
    }

    console.log(`C-01 : ⚠️  ${results.length} occurrence(s) de \`let\`/ \`var\` détectées sous ./src :`);

    for (const warning of results) {
        console.log(
            ` - ${path.relative(process.cwd(), warning.file)}:${warning.line} (${warning.keyword}) ${warning.code}`,
        );
    }

    console.log('\nConseil: remplacez ces déclarations par `const` lorsque possible.');
}

main().catch((err) => {
    console.error('Erreur durant le test de conformité:', err);
    process.exitCode = 1;
});
