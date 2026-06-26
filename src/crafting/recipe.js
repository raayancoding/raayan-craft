/** Remove empty border rows/columns, returning the tight subgrid (or [[]] if empty). */
export function trim(grid) {
    let top = grid.length;
    let bottom = -1;
    let left = grid[0] ? grid[0].length : 0;
    let right = -1;
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] != null) {
                top = Math.min(top, r);
                bottom = Math.max(bottom, r);
                left = Math.min(left, c);
                right = Math.max(right, c);
            }
        }
    }
    if (bottom < 0)
        return [[]]; // empty
    const out = [];
    for (let r = top; r <= bottom; r++)
        out.push(grid[r].slice(left, right + 1));
    return out;
}
export function matchShaped(grid, recipe) {
    const g = trim(grid);
    const p = trim(recipe.rows);
    if (g.length !== p.length)
        return false;
    for (let r = 0; r < g.length; r++) {
        if (g[r].length !== p[r].length)
            return false;
        for (let c = 0; c < g[r].length; c++) {
            if ((g[r][c] ?? null) !== (p[r][c] ?? null))
                return false;
        }
    }
    return true;
}
export function matchShapeless(grid, recipe) {
    const cells = [];
    for (const row of grid)
        for (const cell of row)
            if (cell != null)
                cells.push(cell);
    if (cells.length !== recipe.items.length)
        return false;
    const a = [...cells].sort((x, y) => x - y);
    const b = [...recipe.items].sort((x, y) => x - y);
    return a.every((v, i) => v === b[i]);
}
/** First matching recipe's output for the given grid, or null. */
export function findRecipe(grid, recipes) {
    for (const recipe of recipes) {
        const ok = recipe.kind === 'shaped' ? matchShaped(grid, recipe) : matchShapeless(grid, recipe);
        if (ok)
            return recipe.out;
    }
    return null;
}
