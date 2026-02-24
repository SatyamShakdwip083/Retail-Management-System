"""Create diagram PNGs using Pillow ImageDraw."""
import os
from PIL import Image, ImageDraw, ImageFont

OUT = "report_images"
os.makedirs(OUT, exist_ok=True)

def get_font(size):
    try:
        return ImageFont.truetype("arial.ttf", size)
    except:
        return ImageFont.load_default()

def use_case():
    img = Image.new('RGB', (800, 520), 'white')
    d = ImageDraw.Draw(img)
    f, fs = get_font(14), get_font(11)
    d.text((400, 25), "Use Case Diagram - FashionHub Retail Management System", fill='#333', anchor='mm', font=f)
    # Actors
    for i, (name, y) in enumerate([("Store Manager", 90), ("Sales Team", 160), ("Warehouse", 230), ("Customer", 300)]):
        d.rounded_rectangle([(50, y), (170, y+55)], radius=8, fill='#e8f4f8', outline='#2c5282', width=2)
        d.text((110, y+27), name, fill='#333', anchor='mm', font=fs)
    # Use cases
    ucs = ["View Dashboard", "Create Order", "Update Inventory", "Track Order", "View Analytics"]
    for i, uc in enumerate(ucs):
        y = 100 + i * 75
        d.ellipse([(400, y), (580, y+40)], fill='#fff9e6', outline='#b7791f', width=2)
        d.text((490, y+20), uc, fill='#333', anchor='mm', font=fs)
    # Lines
    for y1, y2 in [(115, 120), (185, 175), (255, 225), (325, 275)]:
        d.line([(170, y1), (400, y2)], fill='#666', width=1)
    img.save(os.path.join(OUT, "use_case_diagram.png"))
    print("Created use_case_diagram.png")

def architecture():
    img = Image.new('RGB', (700, 520), 'white')
    d = ImageDraw.Draw(img)
    f, fs = get_font(14), get_font(11)
    d.text((350, 30), "System Architecture - Three Tier", fill='#333', anchor='mm', font=f)
    tiers = [("Presentation Tier", "React 18 + Vite (SPA)", "#e8f5e9", 80), 
             ("Application Tier", "Spring Boot 3.2 (REST API)", "#e3f2fd", 210),
             ("Data Tier", "MySQL 8", "#fff3e0", 340)]
    for title, sub, color, y in tiers:
        d.rounded_rectangle([(60, y), (640, y+90)], radius=10, fill=color, outline='#333', width=2)
        d.text((350, y+30), title, fill='#333', anchor='mm', font=f)
        d.text((350, y+60), sub, fill='#555', anchor='mm', font=fs)
    for y1, y2, label in [(170, 210, "HTTP/JSON"), (300, 340, "JDBC/JPA")]:
        d.line([(350, y1), (350, y2)], fill='#333', width=2)
        d.text((370, (y1+y2)//2), label, fill='#333', font=fs)
    img.save(os.path.join(OUT, "system_architecture.png"))
    print("Created system_architecture.png")

def er_diagram():
    img = Image.new('RGB', (750, 450), 'white')
    d = ImageDraw.Draw(img)
    f, fs = get_font(14), get_font(10)
    d.text((375, 30), "Entity-Relationship Diagram", fill='#333', anchor='mm', font=f)
    entities = [("stores", 80, 90), ("products", 80, 160), ("customers", 80, 230),
                ("orders", 320, 100), ("order_items", 320, 210), ("inventory", 320, 320),
                ("shipping", 550, 200)]
    for name, x, y in entities:
        d.rounded_rectangle([(x, y), (x+100, y+45)], radius=5, fill='#f5f5f5', outline='#424242', width=2)
        d.text((x+50, y+22), name, fill='#333', anchor='mm', font=fs)
    pairs = [(180, 122, 320, 122), (180, 182, 320, 232), (180, 252, 320, 122), (420, 122, 550, 222)]
    for x1, y1, x2, y2 in pairs:
        d.line([(x1, y1), (x2, y2)], fill='#666', width=1)
    img.save(os.path.join(OUT, "er_diagram.png"))
    print("Created er_diagram.png")

def sequence():
    img = Image.new('RGB', (800, 380), 'white')
    d = ImageDraw.Draw(img)
    f, fs = get_font(14), get_font(10)
    d.text((400, 30), "Sequence Diagram - Order Creation Flow", fill='#333', anchor='mm', font=f)
    for x in [100, 250, 400, 550, 700]:
        d.line([(x, 70), (x, 350)], fill='#ccc')
    actors = [(100, "User"), (250, "Frontend"), (400, "Controller"), (550, "Service"), (700, "DB")]
    for x, name in actors:
        d.rounded_rectangle([(x-40, 55), (x+40, 90)], radius=5, fill='#e3f2fd', outline='#1976d2')
        d.text((x, 72), name, fill='#333', anchor='mm', font=fs)
    msgs = [(100, 250, 130, "Submit"), (250, 400, 170, "POST"), (400, 550, 210, "createOrder"), (550, 700, 250, "Save")]
    for x1, x2, y, lbl in msgs:
        d.line([(x1, y), (x2, y)], fill='#333', width=2)
        d.text(((x1+x2)//2, y-12), lbl, fill='#333', anchor='mm', font=fs)
    img.save(os.path.join(OUT, "sequence_diagram.png"))
    print("Created sequence_diagram.png")

def activity():
    img = Image.new('RGB', (500, 480), 'white')
    d = ImageDraw.Draw(img)
    f, fs = get_font(14), get_font(11)
    d.text((250, 30), "Activity Diagram - Order Status Workflow", fill='#333', anchor='mm', font=f)
    states = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"]
    y = 85
    for s in states:
        d.rounded_rectangle([(150, y), (350, y+45)], radius=8, fill='#e8f5e9', outline='#2e7d32', width=2)
        d.text((250, y+22), s, fill='#333', anchor='mm', font=fs)
        if y < 380:
            d.line([(250, y+45), (250, y+70)], fill='#333', width=2)
        y += 75
    d.text((400, 250), "Cancel\n(restore inventory)", fill='#c62828', font=fs)
    img.save(os.path.join(OUT, "activity_diagram.png"))
    print("Created activity_diagram.png")

def context():
    img = Image.new('RGB', (600, 450), 'white')
    d = ImageDraw.Draw(img)
    f, fs = get_font(14), get_font(11)
    d.text((300, 30), "Context Diagram - System Boundary", fill='#333', anchor='mm', font=f)
    d.ellipse([(220, 170), (380, 330)], fill='#e3f2fd', outline='#1976d2', width=3)
    d.text((300, 240), "FashionHub", fill='#333', anchor='mm', font=f)
    d.text((300, 265), "Retail System", fill='#333', anchor='mm', font=fs)
    ext = [("Store Manager", 60, 100), ("Sales Team", 60, 220), ("Warehouse", 60, 340), ("Customer", 470, 220)]
    for name, x, y in ext:
        d.rounded_rectangle([(x, y), (x+110, y+45)], radius=5, fill='#fff3e0', outline='#e65100')
        d.text((x+55, y+22), name, fill='#333', anchor='mm', font=fs)
        cx, cy = 300, 250
        d.line([(x+110 if x<300 else x, y+22), (220 if x<300 else 380, cy)], fill='#666')
    img.save(os.path.join(OUT, "context_diagram.png"))
    print("Created context_diagram.png")

if __name__ == "__main__":
    use_case(); architecture(); er_diagram(); sequence(); activity(); context()
    print("All PNG diagrams created.")
