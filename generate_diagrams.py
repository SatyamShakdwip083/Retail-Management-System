"""Generate diagram images for NTCC report using matplotlib."""
import os
import matplotlib
matplotlib.use('Agg')  # Non-GUI backend
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch

OUT_DIR = "report_images"
os.makedirs(OUT_DIR, exist_ok=True)

def use_case_diagram():
    """Generate Use Case Diagram."""
    fig, ax = plt.subplots(1, 1, figsize=(12, 8))
    ax.set_xlim(0, 14)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    # Actors (stick figures simplified as boxes)
    actors = [("Store Manager", 1, 8), ("Sales Team", 1, 6), ("Warehouse", 1, 4), ("Customer", 1, 2)]
    for name, x, y in actors:
        ax.add_patch(FancyBboxPatch((x-0.3, y-0.3), 0.6, 0.6, boxstyle="round,pad=0.05", facecolor='#e8f4f8', edgecolor='#2c5282', linewidth=2))
        ax.text(x, y, name[:3], ha='center', va='center', fontsize=8, fontweight='bold')
        ax.text(x-0.5, y-0.7, name, ha='center', va='top', fontsize=9)
    
    # Use cases (ovals)
    use_cases = ["View Dashboard", "Create Order", "Update Inventory", "Track Order", "View Analytics", "Manage Products", "Login"]
    ux, uy = 7, 5
    for i, uc in enumerate(use_cases):
        yi = 8 - i * 1.1
        ellipse = mpatches.Ellipse((ux, yi), 2.2, 0.5, facecolor='#fff9e6', edgecolor='#b7791f', linewidth=2)
        ax.add_patch(ellipse)
        ax.text(ux, yi, uc, ha='center', va='center', fontsize=8)
    
    # Connections
    ax.plot([1.3, 5.5], [8, 7.5], 'k-', lw=1)
    ax.plot([1.3, 5.5], [6, 6.5], 'k-', lw=1)
    ax.plot([1.3, 5.5], [4, 5], 'k-', lw=1)
    ax.plot([1.3, 5.5], [2, 3.5], 'k-', lw=1)
    
    ax.set_title("Use Case Diagram - FashionHub Retail Management System", fontsize=12, fontweight='bold')
    plt.tight_layout()
    plt.savefig(os.path.join(OUT_DIR, "use_case_diagram.png"), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close()
    print("Created use_case_diagram.png")

def system_architecture():
    """Generate System Architecture Diagram."""
    fig, ax = plt.subplots(1, 1, figsize=(10, 8))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    # Three tiers
    tiers = [
        ("Presentation Tier", 5, 8, "React 18 + Vite\n(SPA, Role-based UI)"),
        ("Application Tier", 5, 5, "Spring Boot 3.2\n(REST API, Business Logic)"),
        ("Data Tier", 5, 2, "MySQL 8\n(Products, Orders, Inventory, etc.)")
    ]
    colors = ['#e8f5e9', '#e3f2fd', '#fff3e0']
    
    for i, (title, x, y, content) in enumerate(tiers):
        rect = FancyBboxPatch((1, y-0.8), 8, 1.6, boxstyle="round,pad=0.05", facecolor=colors[i], edgecolor='#333', linewidth=2)
        ax.add_patch(rect)
        ax.text(x, y+0.3, title, ha='center', fontsize=11, fontweight='bold')
        ax.text(x, y-0.2, content, ha='center', fontsize=9)
    
    # Arrows
    ax.annotate('', xy=(5, 6.2), xytext=(5, 7.2), arrowprops=dict(arrowstyle='->', lw=2))
    ax.text(5.5, 6.7, 'HTTP/JSON', fontsize=9)
    ax.annotate('', xy=(5, 3.8), xytext=(5, 4.2), arrowprops=dict(arrowstyle='->', lw=2))
    ax.text(5.5, 4, 'JDBC/JPA', fontsize=9)
    
    ax.set_title("System Architecture - Three Tier", fontsize=12, fontweight='bold')
    plt.tight_layout()
    plt.savefig(os.path.join(OUT_DIR, "system_architecture.png"), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close()
    print("Created system_architecture.png")

def er_diagram():
    """Generate ER Diagram (simplified)."""
    fig, ax = plt.subplots(1, 1, figsize=(12, 9))
    ax.set_xlim(0, 12)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    entities = [
        ("stores", 2, 8), ("products", 2, 6), ("customers", 2, 4),
        ("orders", 6, 7), ("order_items", 6, 5), ("inventory", 6, 3), ("shipping", 10, 6)
    ]
    for name, x, y in entities:
        rect = FancyBboxPatch((x-0.6, y-0.35), 1.2, 0.7, facecolor='#f5f5f5', edgecolor='#424242', linewidth=1.5)
        ax.add_patch(rect)
        ax.text(x, y, name, ha='center', va='center', fontsize=9)
    
    # Relationships
    connections = [(2.6, 6, 5.4, 5.5), (2.6, 4, 5.4, 6.5), (6.6, 6.5, 9.4, 6), (2.6, 6, 5.4, 6.5), (2.6, 8, 5.4, 3.2)]
    for x1, y1, x2, y2 in connections:
        ax.plot([x1, x2], [y1, y2], 'k-', lw=1)
    
    ax.set_title("Entity-Relationship Diagram (Simplified)", fontsize=12, fontweight='bold')
    plt.tight_layout()
    plt.savefig(os.path.join(OUT_DIR, "er_diagram.png"), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close()
    print("Created er_diagram.png")

def sequence_diagram():
    """Generate Sequence Diagram for Order Creation."""
    fig, ax = plt.subplots(1, 1, figsize=(14, 8))
    ax.set_xlim(0, 14)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    actors = [("User", 2), ("Frontend", 4), ("Controller", 6), ("OrderService", 8), ("DB", 12)]
    for i, (name, x) in enumerate(actors):
        ax.axvline(x=x, ymin=0.1, ymax=0.9, color='gray', linestyle='--', alpha=0.7)
        ax.add_patch(FancyBboxPatch((x-0.4, 0.5), 0.8, 0.4, facecolor='#e3f2fd', edgecolor='#1976d2'))
        ax.text(x, 0.7, name[:4], ha='center', va='center', fontsize=8)
    
    # Messages
    msgs = [(2, 4, 1.5, "Submit Order"), (4, 6, 2.5, "POST /orders"), (6, 8, 3.5, "createOrder()"), 
            (8, 12, 4.5, "Save"), (12, 8, 5.5, "OK"), (8, 6, 6.5, "OrderDto")]
    for x1, x2, y, label in msgs:
        ax.annotate('', xy=(x2, y), xytext=(x1, y), arrowprops=dict(arrowstyle='->', lw=1.5))
        ax.text((x1+x2)/2, y+0.1, label, ha='center', fontsize=8)
    
    ax.set_title("Sequence Diagram - Order Creation Flow", fontsize=12, fontweight='bold')
    plt.tight_layout()
    plt.savefig(os.path.join(OUT_DIR, "sequence_diagram.png"), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close()
    print("Created sequence_diagram.png")

def activity_diagram():
    """Generate Activity Diagram for Order Workflow."""
    fig, ax = plt.subplots(1, 1, figsize=(10, 8))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    states = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"]
    y_pos = 8
    for s in states:
        rect = FancyBboxPatch((3.5, y_pos-0.3), 3, 0.6, boxstyle="round,pad=0.05", facecolor='#e8f5e9', edgecolor='#2e7d32')
        ax.add_patch(rect)
        ax.text(5, y_pos, s, ha='center', va='center', fontsize=10)
        if y_pos > 2:
            ax.annotate('', xy=(5, y_pos-0.8), xytext=(5, y_pos-0.4), arrowprops=dict(arrowstyle='->', lw=2))
        y_pos -= 1.5
    
    # Cancel path
    ax.plot([6.5, 8, 8, 6.5], [7, 7, 2, 2], 'r--', lw=1.5)
    ax.text(8.2, 4.5, "Cancel\n(restore\ninventory)", fontsize=8)
    
    ax.set_title("Activity Diagram - Order Status Workflow", fontsize=12, fontweight='bold')
    plt.tight_layout()
    plt.savefig(os.path.join(OUT_DIR, "activity_diagram.png"), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close()
    print("Created activity_diagram.png")

def context_diagram():
    """Generate Context Diagram."""
    fig, ax = plt.subplots(1, 1, figsize=(10, 8))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    center = mpatches.Circle((5, 5), 1.2, facecolor='#e3f2fd', edgecolor='#1976d2', linewidth=2)
    ax.add_patch(center)
    ax.text(5, 5, "FashionHub\nRetail\nSystem", ha='center', va='center', fontsize=10)
    
    externals = [("Store Manager", 1, 8), ("Sales Team", 1, 5), ("Warehouse", 1, 2), ("Customer", 9, 5)]
    for name, x, y in externals:
        rect = FancyBboxPatch((x-0.5, y-0.3), 1, 0.6, facecolor='#fff3e0', edgecolor='#e65100')
        ax.add_patch(rect)
        ax.text(x, y, name[:4], ha='center', va='center', fontsize=8)
        ax.plot([x+0.5 if x<5 else x-0.5, 4 if x<5 else 6], [y, 5], 'k-', lw=1)
    
    ax.set_title("Context Diagram - System Boundary", fontsize=12, fontweight='bold')
    plt.tight_layout()
    plt.savefig(os.path.join(OUT_DIR, "context_diagram.png"), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close()
    print("Created context_diagram.png")

if __name__ == "__main__":
    use_case_diagram()
    system_architecture()
    er_diagram()
    sequence_diagram()
    activity_diagram()
    context_diagram()
    print("All diagrams generated in", OUT_DIR)
