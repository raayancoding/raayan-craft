import { HOTBAR_SIZE } from '../../inventory/inventory.js';
import { CraftingGrid } from '../../crafting/crafting-grid.js';
import { itemIconDataUrl } from './item-icon.js';
const SLOT = 50;
/**
 * Crafting + inventory screen with a held-stack cursor. Works for the 2x2
 * player grid (toggled by a key) or a 3x3 crafting table (opened on demand).
 */
export class CraftingScreen {
    inventory;
    registry;
    overlay;
    heldEl;
    cellRefs = [];
    grid;
    held = null;
    open = false;
    constructor(inventory, registry, recipes, gridN, title, toggleKey) {
        this.inventory = inventory;
        this.registry = registry;
        this.grid = new CraftingGrid(gridN, registry, recipes);
        this.overlay = document.createElement('div');
        Object.assign(this.overlay.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(0,0,0,0.5)',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '30',
        });
        const panel = document.createElement('div');
        Object.assign(panel.style, {
            background: '#c6c6c6',
            border: '4px solid #373737',
            borderRadius: '6px',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
        });
        panel.addEventListener('contextmenu', (e) => e.preventDefault());
        const heading = document.createElement('div');
        heading.textContent = title;
        Object.assign(heading.style, { font: 'bold 16px monospace', color: '#222' });
        panel.appendChild(heading);
        // Crafting row: grid + arrow + output.
        const craftRow = document.createElement('div');
        Object.assign(craftRow.style, { display: 'flex', alignItems: 'center', gap: '12px' });
        const gridEl = this.makeGrid(gridN);
        for (let i = 0; i < gridN * gridN; i++) {
            gridEl.appendChild(this.makeCell({ kind: 'slot', container: this.grid, index: i }));
        }
        const arrow = document.createElement('div');
        arrow.textContent = '→';
        Object.assign(arrow.style, { font: 'bold 26px monospace', color: '#444' });
        const outputCell = this.makeCell({ kind: 'output' });
        craftRow.appendChild(gridEl);
        craftRow.appendChild(arrow);
        craftRow.appendChild(outputCell);
        panel.appendChild(craftRow);
        const sep = document.createElement('div');
        Object.assign(sep.style, { height: '2px', background: '#9a9a9a', margin: '4px 0' });
        panel.appendChild(sep);
        // Main inventory (slots HOTBAR_SIZE..size-1) then hotbar row (0..HOTBAR_SIZE-1).
        const main = this.makeGrid(HOTBAR_SIZE);
        for (let s = HOTBAR_SIZE; s < this.inventory.size; s++) {
            main.appendChild(this.makeCell({ kind: 'slot', container: this.inventory, index: s }));
        }
        const hotbar = this.makeGrid(HOTBAR_SIZE);
        for (let s = 0; s < HOTBAR_SIZE; s++) {
            hotbar.appendChild(this.makeCell({ kind: 'slot', container: this.inventory, index: s }));
        }
        panel.appendChild(main);
        panel.appendChild(hotbar);
        this.overlay.appendChild(panel);
        document.body.appendChild(this.overlay);
        this.heldEl = document.createElement('div');
        Object.assign(this.heldEl.style, {
            position: 'fixed',
            width: `${SLOT - 12}px`,
            height: `${SLOT - 12}px`,
            pointerEvents: 'none',
            zIndex: '40',
            display: 'none',
            imageRendering: 'pixelated',
            backgroundSize: 'cover',
        });
        document.body.appendChild(this.heldEl);
        if (toggleKey) {
            document.addEventListener('keydown', (e) => {
                if (e.code === toggleKey) {
                    e.preventDefault();
                    this.toggle();
                }
            });
        }
        // Escape always closes any open crafting screen
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Escape' && this.open) {
                this.close();
            }
        });
        document.addEventListener('mousemove', this.onMove);
    }
    isOpen() {
        return this.open;
    }
    // --- Debug/test hooks (drive the real craft path headlessly) ---
    get debugGrid() {
        return this.grid;
    }
    get debugHeld() {
        return this.held;
    }
    debugRefresh() {
        this.render();
    }
    debugClickOutput() {
        this.leftClick({ kind: 'output' });
    }
    openScreen() {
        if (this.open)
            return;
        this.open = true;
        this.overlay.style.display = 'flex';
        if (document.pointerLockElement)
            document.exitPointerLock();
        this.render();
    }
    close() {
        if (!this.open)
            return;
        this.open = false;
        this.overlay.style.display = 'none';
        this.returnToInventory(this.held);
        this.held = null;
        // Return any items left in the crafting grid.
        for (let i = 0; i < this.grid.size; i++)
            this.returnToInventory(this.grid.takeStack(i));
        this.heldEl.style.display = 'none';
    }
    toggle() {
        if (this.open)
            this.close();
        else
            this.openScreen();
    }
    returnToInventory(stack) {
        if (!stack)
            return;
        const left = this.inventory.add(stack.item, stack.count);
        if (left > 0)
            stack.count = left; // (inventory full; dropped on the floor would be nicer, but keep simple)
    }
    makeGrid(cols) {
        const g = document.createElement('div');
        Object.assign(g.style, {
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, ${SLOT}px)`,
            gap: '4px',
        });
        return g;
    }
    makeCell(ref) {
        const cell = document.createElement('div');
        Object.assign(cell.style, {
            width: `${SLOT}px`,
            height: `${SLOT}px`,
            background: ref.kind === 'output' ? '#7d7d7d' : '#8b8b8b',
            border: '2px solid #5a5a5a',
            borderRadius: '3px',
            position: 'relative',
            boxSizing: 'border-box',
            cursor: 'pointer',
        });
        cell.addEventListener('mousedown', (e) => {
            e.preventDefault();
            if (e.button === 0)
                this.leftClick(ref);
            else if (e.button === 2)
                this.rightClick(ref);
        });
        this.cellRefs.push({ el: cell, ref });
        return cell;
    }
    leftClick(ref) {
        if (ref.kind === 'output') {
            this.craftOutput();
        }
        else if (this.held === null) {
            this.held = ref.container.takeStack(ref.index);
        }
        else {
            this.held = ref.container.placeStack(ref.index, this.held);
        }
        this.afterChange();
    }
    rightClick(ref) {
        if (ref.kind === 'output') {
            this.craftOutput();
            this.afterChange();
            return;
        }
        if (this.held === null) {
            this.held = ref.container.splitStack(ref.index);
        }
        else {
            const cur = ref.container.getStack(ref.index);
            if (!cur) {
                ref.container.placeStack(ref.index, { item: this.held.item, count: 1 });
                this.decHeld();
            }
            else if (cur.item === this.held.item && cur.count < this.registry.maxStack(cur.item)) {
                cur.count += 1;
                this.decHeld();
            }
        }
        this.afterChange();
    }
    craftOutput() {
        const res = this.grid.result();
        if (!res)
            return;
        if (this.held === null) {
            this.held = { item: res.item, count: res.count };
            this.grid.consumeOne();
        }
        else if (this.held.item === res.item &&
            this.held.count + res.count <= this.registry.maxStack(res.item)) {
            this.held.count += res.count;
            this.grid.consumeOne();
        }
    }
    decHeld() {
        if (!this.held)
            return;
        this.held.count -= 1;
        if (this.held.count <= 0)
            this.held = null;
    }
    afterChange() {
        this.render();
    }
    onMove = (e) => {
        if (!this.open || !this.held)
            return;
        this.heldEl.style.left = `${e.clientX - (SLOT - 12) / 2}px`;
        this.heldEl.style.top = `${e.clientY - (SLOT - 12) / 2}px`;
    };
    render() {
        for (const { el, ref } of this.cellRefs) {
            const stack = ref.kind === 'output' ? this.outputStack() : ref.container.getStack(ref.index);
            this.paintCell(el, stack, ref.kind === 'output');
        }
        if (this.held) {
            this.heldEl.style.display = 'block';
            this.heldEl.style.backgroundImage = `url(${itemIconDataUrl(this.registry.def(this.held.item).tile)})`;
        }
        else {
            this.heldEl.style.display = 'none';
        }
    }
    outputStack() {
        const r = this.grid.result();
        return r ? { item: r.item, count: r.count } : null;
    }
    paintCell(el, stack, ghost) {
        el.innerHTML = '';
        if (!stack)
            return;
        const def = this.registry.def(stack.item);
        const img = document.createElement('img');
        img.src = itemIconDataUrl(def.tile);
        Object.assign(img.style, {
            position: 'absolute',
            inset: '5px',
            width: `${SLOT - 10}px`,
            height: `${SLOT - 10}px`,
            imageRendering: 'pixelated',
            opacity: ghost ? '0.95' : '1',
        });
        el.appendChild(img);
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
            el.appendChild(label);
        }
    }
}
