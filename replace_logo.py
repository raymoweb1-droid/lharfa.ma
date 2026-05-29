import os

def replace_logo_filename():
    target_dir = r'c:\Users\user\Desktop\HRFA-FINAL\lharfa.ma'
    old_text = 'logo.png.jpeg'
    new_text = 'logo1.png'
    
    for root, dirs, files in os.walk(target_dir):
        for file in files:
            if file.endswith(('.html', '.js', '.css', '.md')):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    if old_text in content:
                        new_content = content.replace(old_text, new_text)
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"Updated: {file_path}")
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    replace_logo_filename()
