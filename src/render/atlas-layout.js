/** Pure UV math for an NxM tile atlas. Row 0 is the top of the texture. (THREE-free.) */
export class AtlasLayout {
    cols;
    rows;
    constructor(cols, rows) {
        this.cols = cols;
        this.rows = rows;
    }
    tileUVRect(tile) {
        const col = tile % this.cols;
        const row = Math.floor(tile / this.cols);
        const u0 = col / this.cols;
        const u1 = (col + 1) / this.cols;
        const v1 = 1 - row / this.rows;
        const v0 = 1 - (row + 1) / this.rows;
        return { u0, v0, u1, v1 };
    }
}
