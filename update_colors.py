import os

def replace_hex_colors():
    target_dir = r'c:\Users\user\Desktop\HRFA-FINAL\lharfa.ma'
    old_color = '#FF0000'
    new_color = '#FF3F00'
    
    for root, dirs, files in os.walk(target_dir):
        for file in files:
            if file.endswith(('.html', '.js', '.css')):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    if old_color in content or old_color.lower() in content:
                        new_content = content.replace(old_color, new_color)
                        new_content = new_content.replace(old_color.lower(), new_color)
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"Updated Color in: {file_path}")
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    replace_hex_colors()
