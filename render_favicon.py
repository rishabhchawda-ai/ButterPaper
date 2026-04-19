from PIL import Image
import os

png_path = r'e:\Projects(self)\AGENT_TRACE\phoenix\app\src\assets\ButterPaperLogo.png'
ico_path = r'e:\Projects(self)\AGENT_TRACE\phoenix\app\public\favicon.ico'

try:
    img = Image.open(png_path)
    img.save(ico_path, format='ICO', sizes=[(32, 32), (64, 64)])
    print(f'Successfully generated proper ICO at {ico_path}')
except Exception as e:
    print(f'Error: {e}')
