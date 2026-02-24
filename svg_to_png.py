"""Convert SVG to PNG using svglib and reportlab."""
import os
from svglib.svglib import svg2rlg
from reportlab.graphics import renderPM

img_dir = "report_images"
for name in ["use_case_diagram", "system_architecture", "er_diagram", "sequence_diagram", "activity_diagram", "context_diagram"]:
    path = os.path.join(img_dir, f"{name}.svg")
    if os.path.exists(path):
        drawing = svg2rlg(path)
        if drawing:
            renderPM.drawToFile(drawing, os.path.join(img_dir, f"{name}.png"), fmt="PNG", dpi=150)
            print(f"Converted {name}.svg to PNG")
