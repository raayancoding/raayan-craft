import { takeFrom, splitAt, placeInto } from '../inventory/slot-container.js';
import { findRecipe } from './recipe.js';
/** An NxN crafting grid; a SlotContainer plus a computed recipe result. */
export class CraftingGrid {
    n;
    registry;
    recipes;
    cells;
    size;
    constructor(n, registry, recipes) {
        this.n = n;
        this.registry = registry;
        this.recipes = recipes;
        this.size = n * n;
        this.cells = new Array(this.size).fill(null);
    }
    getStack(i) {
        return this.cells[i];
    }
    takeStack(i) {
        return takeFrom(this.cells, i);
    }
    splitStack(i) {
        return splitAt(this.cells, i);
    }
    placeStack(i, held) {
        return placeInto(this.cells, i, held, this.registry);
    }
    /** The grid as item ids (counts ignored) for recipe matching. */
    gridIds() {
        const out = [];
        for (let r = 0; r < this.n; r++) {
            const row = [];
            for (let c = 0; c < this.n; c++) {
                const s = this.cells[r * this.n + c];
                row.push(s ? s.item : null);
            }
            out.push(row);
        }
        return out;
    }
    result() {
        return findRecipe(this.gridIds(), this.recipes);
    }
    /** Consume one of every non-empty ingredient cell (after a successful craft). */
    consumeOne() {
        for (let i = 0; i < this.size; i++) {
            const s = this.cells[i];
            if (s) {
                s.count -= 1;
                if (s.count <= 0)
                    this.cells[i] = null;
            }
        }
    }
    /** True if any cell holds an item. */
    hasItems() {
        return this.cells.some((c) => c !== null);
    }
}
