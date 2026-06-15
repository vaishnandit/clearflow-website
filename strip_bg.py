from rembg import remove
from PIL import Image
import os

images = [
    "public/images/data_mess_clay_1781500110406.png",
    "public/images/engine_clay_v2_1781500391263.png",
    "public/images/dashboard_clay_v2_1781500412127.png"
]

for img_path in images:
    if os.path.exists(img_path):
        input_image = Image.open(img_path)
        output_image = remove(input_image)
        output_image.save(img_path)
        print(f"Removed background for {img_path}")
