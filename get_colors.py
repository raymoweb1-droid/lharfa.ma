import sys
from PIL import Image
from collections import Counter

def get_dominant_colors(image_path, num_colors=5):
    try:
        img = Image.open(image_path)
        img = img.convert('RGB')
        
        # Resize to speed up processing
        img.thumbnail((100, 100))
        
        pixels = list(img.getdata())
        
        # Filter out purely white/transparent backgrounds roughly
        valid_pixels = [p for p in pixels if not (p[0] > 240 and p[1] > 240 and p[2] > 240)]
        
        if not valid_pixels:
            valid_pixels = pixels
            
        counter = Counter(valid_pixels)
        top_colors = counter.most_common(num_colors)
        
        print("Dominant Colors:")
        for color, count in top_colors:
            hex_color = '#{:02x}{:02x}{:02x}'.format(*color)
            print(f"{hex_color} - Count: {count}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    get_dominant_colors('logo.png.jpeg')
