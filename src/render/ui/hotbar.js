import { HOTBAR_SIZE } from '../../inventory/inventory.js';
import { itemIconDataUrl } from './item-icon.js';
const SLOT = 52; // px
/** Always-visible hotbar HUD reading the first HOTBAR_SIZE inventory slots. */
export class Hotbar {
    inventory;
    registry;
    root;
    cells = [];
    constructor(inventory, registry) {
        this.inventory = inventory;
        this.registry = registry;
        this.root = document.createElement('div');
        Object.assign(this.root.style, {
            position: 'fixed',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '4px',
            zIndex: '20',
            pointerEvents: 'none',
        });
        for (let i = 0; i < HOTBAR_SIZE; i++) {
            const cell = document.createElement('div');
            Object.assign(cell.style, {
                width: `${SLOT}px`,
                height: `${SLOT}px`,
                background: 'rgba(0,0,0,0.35)',
                border: '2px solid #2b2b2b',
                borderRadius: '4px',
                position: 'relative',
                boxSizing: 'border-box',
            });
            this.cells.push(cell);
            this.root.appendChild(cell);
        }
        document.body.appendChild(this.root);
        this.update();
    }
    update() {
        for (let i = 0; i < HOTBAR_SIZE; i++) {
            const cell = this.cells[i];
            const stack = this.inventory.slots[i];
            cell.style.borderColor = i === this.inventory.selected ? '#ffffff' : '#2b2b2b';
            cell.innerHTML = '';
            if (!stack)
                continue;
            const def = this.registry.def(stack.item);
            const img = document.createElement('img');
            img.src = itemIconDataUrl(def.tile);
            Object.assign(img.style, {
                position: 'absolute',
                inset: '6px',
                width: `${SLOT - 12}px`,
                height: `${SLOT - 12}px`,
                imageRendering: 'pixelated',
            });
            cell.appendChild(img);
            if (stack.count > 1) {
                const label = document.createElement('span');
                label.textContent = String(stack.count);
                Object.assign(label.style, {
                    position: 'absolute',
                    right: '3px',
                    bottom: '1px',
                    color: '#fff',
                    font: 'bold 13px monospace',
                    textShadow: '1px 1px 0 #000',
                });
                cell.appendChild(label);
            }
        }
    }
}
