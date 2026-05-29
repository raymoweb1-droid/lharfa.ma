import os

def replace_legacy_branding():
    target_dir = r'c:\Users\user\Desktop\HRFA-FINAL\lharfa.ma'
    replacements = [
        ('lharfa.ma', 'lharfa.ma'),
        ('albane.ma', 'lharfa.ma'),
        ('Lharfa.ma', 'lharfa.ma')
    ]
    
    for root, dirs, files in os.walk(target_dir):
        for file in files:
            if file.endswith(('.html', '.js', '.css', '.md')):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    changed = False
                    for old, new in replacements:
                        if old in content:
                            content = content.replace(old, new)
                            changed = True
                    
                    if changed:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        print(f"Branding Updated: {file_path}")
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    replace_legacy_branding()
