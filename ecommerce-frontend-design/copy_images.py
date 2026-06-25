import os
import shutil
import glob

# Source path where images were generated
brain_dir = r"C:\Users\Admin\.gemini\antigravity-ide\brain\4ddb127c-a4f3-4583-8e5b-1f32678e5ed3"

# Target path inside the workspace
target_dir = os.path.join("assets", "images")

# Create target dir if it doesn't exist
os.makedirs(target_dir, exist_ok=True)

# List of files we want to map and copy
file_mappings = {
    "hero_banner": ["hero_banner.png"],
    "oak_chair": ["oak_chair.png", "oak_chair_alt1.png", "oak_chair_alt2.png"],
    "ambient_lamp": ["ambient_lamp.png", "ambient_lamp_alt1.png"],
    "wireless_speaker": ["wireless_speaker.png", "wireless_speaker_alt1.png"],
    "teapot_set": ["teapot_set.png", "teapot_set_alt1.png"],
    "french_press": ["french_press.png", "french_press_alt1.png"],
    "soy_candle": ["soy_candle.png", "soy_candle_alt1.png"]
}

for prefix, dest_names in file_mappings.items():
    # Find matching files in the brain directory (e.g., hero_banner_*.png)
    pattern = os.path.join(brain_dir, f"{prefix}_*.png")
    matches = glob.glob(pattern)
    
    if matches:
        # Get the latest generated file for this prefix
        latest_match = max(matches, key=os.path.getmtime)
        print(f"Found latest for {prefix}: {os.path.basename(latest_match)}")
        
        # Copy to each destination
        for dest_name in dest_names:
            dest_path = os.path.join(target_dir, dest_name)
            shutil.copy2(latest_match, dest_path)
            print(f"  Copied to {dest_path}")
    else:
        print(f"No match found for {prefix}_*.png in {brain_dir}")

print("Image copy operations completed!")
