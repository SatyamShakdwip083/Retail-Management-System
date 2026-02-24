"""Generate diagram SVGs for NTCC report - no external dependencies."""
import os

OUT = "report_images"
os.makedirs(OUT, exist_ok=True)

def write_svg(path, content):
    with open(os.path.join(OUT, path), 'w') as f:
        f.write(content)

def use_case_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="white"/>
  <text x="400" y="30" text-anchor="middle" font-size="16" font-weight="bold">Use Case Diagram - FashionHub Retail Management System</text>
  <rect x="40" y="80" width="120" height="60" rx="5" fill="#e8f4f8" stroke="#2c5282" stroke-width="2"/>
  <text x="100" y="110" text-anchor="middle">Store Manager</text>
  <rect x="40" y="160" width="120" height="60" rx="5" fill="#e8f4f8" stroke="#2c5282" stroke-width="2"/>
  <text x="100" y="190" text-anchor="middle">Sales Team</text>
  <rect x="40" y="240" width="120" height="60" rx="5" fill="#e8f4f8" stroke="#2c5282" stroke-width="2"/>
  <text x="100" y="270" text-anchor="middle">Warehouse</text>
  <rect x="40" y="320" width="120" height="60" rx="5" fill="#e8f4f8" stroke="#2c5282" stroke-width="2"/>
  <text x="100" y="350" text-anchor="middle">Customer</text>
  <ellipse cx="450" cy="110" rx="90" ry="25" fill="#fff9e6" stroke="#b7791f" stroke-width="2"/>
  <text x="450" y="115" text-anchor="middle" font-size="12">View Dashboard</text>
  <ellipse cx="450" cy="170" rx="90" ry="25" fill="#fff9e6" stroke="#b7791f" stroke-width="2"/>
  <text x="450" y="175" text-anchor="middle" font-size="12">Create Order</text>
  <ellipse cx="450" cy="230" rx="90" ry="25" fill="#fff9e6" stroke="#b7791f" stroke-width="2"/>
  <text x="450" y="235" text-anchor="middle" font-size="12">Update Inventory</text>
  <ellipse cx="450" cy="290" rx="90" ry="25" fill="#fff9e6" stroke="#b7791f" stroke-width="2"/>
  <text x="450" y="295" text-anchor="middle" font-size="12">Track Order</text>
  <ellipse cx="450" cy="350" rx="90" ry="25" fill="#fff9e6" stroke="#b7791f" stroke-width="2"/>
  <text x="450" y="355" text-anchor="middle" font-size="12">View Analytics</text>
  <line x1="160" y1="110" x2="360" y2="110" stroke="#333" stroke-width="1"/>
  <line x1="160" y1="190" x2="360" y2="170" stroke="#333" stroke-width="1"/>
  <line x1="160" y1="270" x2="360" y2="230" stroke="#333" stroke-width="1"/>
  <line x1="160" y1="350" x2="360" y2="290" stroke="#333" stroke-width="1"/>
</svg>'''
    write_svg("use_case_diagram.svg", svg)
    print("Created use_case_diagram.svg")

def architecture_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="700" height="550" viewBox="0 0 700 550">
  <rect width="700" height="550" fill="white"/>
  <text x="350" y="35" text-anchor="middle" font-size="16" font-weight="bold">System Architecture - Three Tier</text>
  <rect x="80" y="80" width="540" height="100" rx="10" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
  <text x="350" y="115" text-anchor="middle" font-size="14" font-weight="bold">Presentation Tier</text>
  <text x="350" y="145" text-anchor="middle" font-size="12">React 18 + Vite (SPA, Role-based UI)</text>
  <rect x="80" y="220" width="540" height="100" rx="10" fill="#e3f2fd" stroke="#1976d2" stroke-width="2"/>
  <text x="350" y="255" text-anchor="middle" font-size="14" font-weight="bold">Application Tier</text>
  <text x="350" y="285" text-anchor="middle" font-size="12">Spring Boot 3.2 (REST API, Business Logic)</text>
  <rect x="80" y="360" width="540" height="100" rx="10" fill="#fff3e0" stroke="#e65100" stroke-width="2"/>
  <text x="350" y="395" text-anchor="middle" font-size="14" font-weight="bold">Data Tier</text>
  <text x="350" y="425" text-anchor="middle" font-size="12">MySQL 8 (Products, Orders, Inventory, Shipping, etc.)</text>
  <path d="M 350 180 L 350 220" stroke="#333" stroke-width="2" fill="none" marker-end="url(#arrow)"/>
  <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><polygon points="0 0, 10 3, 0 6" fill="#333"/></marker></defs>
  <text x="380" y="205" font-size="11">HTTP/JSON</text>
  <path d="M 350 320 L 350 360" stroke="#333" stroke-width="2" fill="none" marker-end="url(#arrow2)"/>
  <defs><marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><polygon points="0 0, 10 3, 0 6" fill="#333"/></marker></defs>
  <text x="380" y="345" font-size="11">JDBC/JPA</text>
</svg>'''
    write_svg("system_architecture.svg", svg)
    print("Created system_architecture.svg")

def er_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="750" height="500" viewBox="0 0 750 500">
  <rect width="750" height="500" fill="white"/>
  <text x="375" y="35" text-anchor="middle" font-size="16" font-weight="bold">Entity-Relationship Diagram</text>
  <rect x="50" y="80" width="100" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="100" y="107" text-anchor="middle">stores</text>
  <rect x="50" y="150" width="100" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="100" y="177" text-anchor="middle">products</text>
  <rect x="50" y="220" width="100" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="100" y="247" text-anchor="middle">customers</text>
  <rect x="280" y="80" width="100" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="330" y="107" text-anchor="middle">orders</text>
  <rect x="280" y="200" width="110" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="335" y="227" text-anchor="middle">order_items</text>
  <rect x="280" y="320" width="100" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="330" y="347" text-anchor="middle">inventory</text>
  <rect x="550" y="180" width="100" height="45" rx="5" fill="#f5f5f5" stroke="#424242" stroke-width="2"/>
  <text x="600" y="207" text-anchor="middle">shipping</text>
  <line x1="150" y1="102" x2="280" y2="102" stroke="#666" stroke-width="1"/>
  <line x1="150" y1="172" x2="280" y2="222" stroke="#666" stroke-width="1"/>
  <line x1="150" y1="242" x2="280" y2="102" stroke="#666" stroke-width="1"/>
  <line x1="380" y1="102" x2="550" y2="202" stroke="#666" stroke-width="1"/>
  <line x1="330" y1="222" x2="330" y2="245" stroke="#666" stroke-width="1"/>
</svg>'''
    write_svg("er_diagram.svg", svg)
    print("Created er_diagram.svg")

def sequence_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">
  <rect width="800" height="400" fill="white"/>
  <text x="400" y="35" text-anchor="middle" font-size="16" font-weight="bold">Sequence Diagram - Order Creation Flow</text>
  <line x1="100" y1="80" x2="100" y2="350" stroke="#ccc" stroke-dasharray="4"/>
  <line x1="250" y1="80" x2="250" y2="350" stroke="#ccc" stroke-dasharray="4"/>
  <line x1="400" y1="80" x2="400" y2="350" stroke="#ccc" stroke-dasharray="4"/>
  <line x1="550" y1="80" x2="550" y2="350" stroke="#ccc" stroke-dasharray="4"/>
  <line x1="700" y1="80" x2="700" y2="350" stroke="#ccc" stroke-dasharray="4"/>
  <rect x="60" y="60" width="80" height="35" rx="5" fill="#e3f2fd" stroke="#1976d2"/>
  <text x="100" y="82" text-anchor="middle">User</text>
  <rect x="210" y="60" width="80" height="35" rx="5" fill="#e3f2fd" stroke="#1976d2"/>
  <text x="250" y="82" text-anchor="middle">Frontend</text>
  <rect x="360" y="60" width="80" height="35" rx="5" fill="#e3f2fd" stroke="#1976d2"/>
  <text x="400" y="82" text-anchor="middle">Controller</text>
  <rect x="510" y="60" width="80" height="35" rx="5" fill="#e3f2fd" stroke="#1976d2"/>
  <text x="550" y="82" text-anchor="middle">Service</text>
  <rect x="660" y="60" width="80" height="35" rx="5" fill="#e3f2fd" stroke="#1976d2"/>
  <text x="700" y="82" text-anchor="middle">Database</text>
  <path d="M 100 120 L 250 120" stroke="#333" stroke-width="1.5" marker-end="url(#arr)"/>
  <text x="175" y="112" text-anchor="middle" font-size="10">Submit Order</text>
  <path d="M 250 150 L 400 150" stroke="#333" stroke-width="1.5" marker-end="url(#arr)"/>
  <text x="325" y="142" text-anchor="middle" font-size="10">POST /orders</text>
  <path d="M 400 180 L 550 180" stroke="#333" stroke-width="1.5" marker-end="url(#arr)"/>
  <text x="475" y="172" text-anchor="middle" font-size="10">createOrder()</text>
  <path d="M 550 210 L 700 210" stroke="#333" stroke-width="1.5" marker-end="url(#arr)"/>
  <text x="625" y="202" text-anchor="middle" font-size="10">Save</text>
  <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><polygon points="0 0, 8 4, 0 8" fill="#333"/></marker></defs>
</svg>'''
    write_svg("sequence_diagram.svg", svg)
    print("Created sequence_diagram.svg")

def activity_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
  <rect width="500" height="500" fill="white"/>
  <text x="250" y="35" text-anchor="middle" font-size="16" font-weight="bold">Activity Diagram - Order Status Workflow</text>
  <rect x="175" y="80" width="150" height="50" rx="10" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
  <text x="250" y="112" text-anchor="middle">PENDING</text>
  <path d="M 250 130 L 250 165" stroke="#333" stroke-width="2" marker-end="url(#a)"/>
  <rect x="175" y="165" width="150" height="50" rx="10" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
  <text x="250" y="197" text-anchor="middle">CONFIRMED</text>
  <path d="M 250 215 L 250 250" stroke="#333" stroke-width="2" marker-end="url(#a)"/>
  <rect x="175" y="250" width="150" height="50" rx="10" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
  <text x="250" y="282" text-anchor="middle">PROCESSING</text>
  <path d="M 250 300 L 250 335" stroke="#333" stroke-width="2" marker-end="url(#a)"/>
  <rect x="175" y="335" width="150" height="50" rx="10" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
  <text x="250" y="367" text-anchor="middle">SHIPPED</text>
  <path d="M 250 385 L 250 420" stroke="#333" stroke-width="2" marker-end="url(#a)"/>
  <rect x="175" y="420" width="150" height="50" rx="10" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
  <text x="250" y="452" text-anchor="middle">DELIVERED</text>
  <text x="380" y="250" font-size="11">Cancel (restore inventory)</text>
  <defs><marker id="a" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><polygon points="0 0, 8 4, 0 8" fill="#333"/></marker></defs>
</svg>'''
    write_svg("activity_diagram.svg", svg)
    print("Created activity_diagram.svg")

def context_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="500" viewBox="0 0 600 500">
  <rect width="600" height="500" fill="white"/>
  <text x="300" y="35" text-anchor="middle" font-size="16" font-weight="bold">Context Diagram - System Boundary</text>
  <circle cx="300" cy="250" r="80" fill="#e3f2fd" stroke="#1976d2" stroke-width="3"/>
  <text x="300" y="240" text-anchor="middle" font-size="14" font-weight="bold">FashionHub</text>
  <text x="300" y="260" text-anchor="middle" font-size="14">Retail System</text>
  <rect x="50" y="80" width="100" height="50" rx="5" fill="#fff3e0" stroke="#e65100"/>
  <text x="100" y="110" text-anchor="middle">Store Manager</text>
  <rect x="50" y="200" width="100" height="50" rx="5" fill="#fff3e0" stroke="#e65100"/>
  <text x="100" y="230" text-anchor="middle">Sales Team</text>
  <rect x="50" y="320" width="100" height="50" rx="5" fill="#fff3e0" stroke="#e65100"/>
  <text x="100" y="350" text-anchor="middle">Warehouse</text>
  <rect x="450" y="200" width="100" height="50" rx="5" fill="#fff3e0" stroke="#e65100"/>
  <text x="500" y="230" text-anchor="middle">Customer</text>
  <line x1="150" y1="105" x2="230" y2="210" stroke="#666"/>
  <line x1="150" y1="225" x2="230" y2="240" stroke="#666"/>
  <line x1="150" y1="345" x2="230" y2="270" stroke="#666"/>
  <line x1="450" y1="225" x2="370" y2="240" stroke="#666"/>
</svg>'''
    write_svg("context_diagram.svg", svg)
    print("Created context_diagram.svg")

if __name__ == "__main__":
    use_case_svg()
    architecture_svg()
    er_svg()
    sequence_svg()
    activity_svg()
    context_svg()
    print("All SVG diagrams created in", OUT)
