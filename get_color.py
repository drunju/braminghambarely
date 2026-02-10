from PIL import Image
import numpy as np

def get_dominant_color(image_path):
    try:
        img = Image.open(image_path)
        img = img.convert("RGBA")
        pixels = np.array(img)
        
        # Filter out transparent pixels
        mask = pixels[:, :, 3] > 0
        pixels = pixels[mask][:, :3]
        
        # Filter out black/white variants to find the "color"
        # Calculate saturation/value to find the pink
        # Simple RGB filter: R > G and R > B for pink/reds
        
        r, g, b = pixels[:,0], pixels[:,1], pixels[:,2]
        pink_mask = (r > g) & (r > b) & (r > 100)
        
        pink_pixels = pixels[pink_mask]
        
        if len(pink_pixels) > 0:
            median_color = np.median(pink_pixels, axis=0)
        else:
            median_color = np.median(pixels, axis=0)

        hex_color = '#{:02x}{:02x}{:02x}'.format(int(median_color[0]), int(median_color[1]), int(median_color[2]))
        
        print(f"Dominant Pink Color: {hex_color}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    get_dominant_color("Yellow Black Brush Streetwear Brand Logo.png")
