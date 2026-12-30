
from pathlib import Path
from PIL import Image

# Images folder
IMAGE_DIR = Path("public/images")

# Supported image formats
SUPPORTED_FORMATS = {".png", ".jpg", ".jpeg"}

converted = 0
original_size = 0
webp_size = 0

print("Starting image optimization...\n")

for image_path in IMAGE_DIR.rglob("*"):
    if not image_path.is_file():
        continue

    if image_path.suffix.lower() not in SUPPORTED_FORMATS:
        continue

    # Keep original PNG/JPG files safe
    output_path = image_path.with_suffix(".webp")

    try:
        with Image.open(image_path) as img:
            original_size += image_path.stat().st_size

            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "A" in img.getbands() else "RGB")

            img.save(
                output_path,
                "WEBP",
                quality=85,
                method=6
            )

        webp_size += output_path.stat().st_size
        converted += 1

        print(f"Converted: {image_path} -> {output_path}")

    except Exception as error:
        print(f"Skipped: {image_path} | {error}")

print("\nOptimization completed!")
print(f"Images converted: {converted}")
print(f"Original size: {original_size / (1024 * 1024):.2f} MB")
print(f"WebP size: {webp_size / (1024 * 1024):.2f} MB")

if original_size:
    saving = (1 - webp_size / original_size) * 100
    print(f"Size reduction: {saving:.1f}%")
