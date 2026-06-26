export class AABB {
    min;
    max;
    constructor(min, max) {
        this.min = min;
        this.max = max;
    }
    static fromCenterSize(center, size) {
        const h = size.scale(0.5);
        return new AABB(center.sub(h), center.add(h));
    }
    translate(v) {
        return new AABB(this.min.add(v), this.max.add(v));
    }
    intersects(o) {
        return (this.min.x < o.max.x &&
            this.max.x > o.min.x &&
            this.min.y < o.max.y &&
            this.max.y > o.min.y &&
            this.min.z < o.max.z &&
            this.max.z > o.min.z);
    }
}
