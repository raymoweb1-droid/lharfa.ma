const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/user/Desktop/lharfa-FINAL/frontend';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const content = fs.readFileSync(path.join(dir, file), 'utf8');
    const scripts = content.match(/<script[\s\S]*?>/g) || [];
    const closers = content.match(/<\/script>/g) || [];
    if (scripts.length !== closers.length) {
        console.log(`ERROR: ${file} has unbalanced script tags: ${scripts.length} open, ${closers.length} close`);
    } else {
        // console.log(`${file}: OK`);
    }
});
