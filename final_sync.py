import os

def replace_hex_colors_v2():
    target_dir = r'c:\Users\user\Desktop\HRFA-FINAL\lharfa.ma'
    replacements = [
        ('#FF4500', '#FF3F00'),
        ('#E64A00', '#D93600'),
        ('lharfa.ma', 'lharfa.ma'), # Just in case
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
                        if old in content or old.lower() in content:
                            content = content.replace(old, new)
                            content = content.replace(old.lower(), new)
                            changed = True
                    
                    if changed:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        print(f"Updated: {file_path}")
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    replace_hex_colors_v2()
