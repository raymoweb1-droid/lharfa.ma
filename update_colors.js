const fs = require('fs');
const path = require('path');

const directoryPath = __dirname;

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace old orange hex colors with new logo orange
    content = content.replace(/#FF3F00/gi, '#FF3F00');
    content = content.replace(/#FF3F00/gi, '#FF3F00');

    // Replace old orange rgb/rgba combinations
    // #FF3F00 -> 255, 77, 0
    content = content.replace(/rgba?\(\s*255\s*,\s*77\s*,\s*0/gi, 'rgba(255, 63, 0');
    // #FF3F00 -> 255, 94, 19
    content = content.replace(/rgba?\(\s*255\s*,\s*94\s*,\s*19/gi, 'rgba(255, 63, 0');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file !== '.git' && file !== 'node_modules') {
                walkDir(fullPath);
            }
        } else {
            if (fullPath.endsWith('.html') || fullPath.endsWith('.css') || fullPath.endsWith('.js')) {
                replaceInFile(fullPath);
            }
        }
    }
}

walkDir(directoryPath);
console.log('Color update complete.');
