const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\user\\Desktop\\lharfa-FINAL\\frontend';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // 1. Add footer.js if missing
    if (!content.includes('footer.js')) {
        const headEnd = content.indexOf('</head>');
        if (headEnd !== -1) {
            content = content.replace('</head>', '    <script src="footer.js" defer></script>\n</head>');
            changed = true;
        }
    }

    // 2. Add footer-container if missing
    if (!content.includes('footer-container')) {
        const bodyEnd = content.lastIndexOf('</body>');
        if (bodyEnd !== -1) {
            content = content.slice(0, bodyEnd) + '    <div class="footer-container"></div>\n' + content.slice(bodyEnd);
            changed = true;
        }
    }

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${file}`);
    } else {
        console.log(`Already OK: ${file}`);
    }
});
