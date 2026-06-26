const REGEN_HUNGER_THRESHOLD = 18;
const REGEN_INTERVAL = 3; // seconds per 1 health regenerated
const STARVE_INTERVAL = 3; // seconds per 1 starvation damage
const EXHAUSTION_PER_UNIT = 4; // exhaustion needed to drain 1 saturation/hunger
const PASSIVE_EXHAUSTION = 0.012; // per second, just from existing
/** Player vitals: health, hunger, saturation, and the regen/starvation loop. */
export class SurvivalState {
    health = 20;
    hunger = 20;
    saturation = 5;
    maxHealth = 20;
    maxHunger = 20;
    exhaustion = 0;
    regenTimer = 0;
    starveTimer = 0;
    isDead() {
        return this.health <= 0;
    }
    damage(amount) {
        if (amount <= 0)
            return;
        this.health = Math.max(0, this.health - amount);
    }
    heal(amount) {
        this.health = Math.min(this.maxHealth, this.health + amount);
    }
    /** Eat food: restore hunger (and saturation, capped at the new hunger). */
    eat(foodPoints, saturationPoints) {
        this.hunger = Math.min(this.maxHunger, this.hunger + foodPoints);
        this.saturation = Math.min(this.hunger, this.saturation + saturationPoints);
    }
    /** Activity cost: drains saturation first, then hunger. */
    addExhaustion(amount) {
        this.exhaustion += amount;
        while (this.exhaustion >= EXHAUSTION_PER_UNIT) {
            this.exhaustion -= EXHAUSTION_PER_UNIT;
            if (this.saturation > 0)
                this.saturation = Math.max(0, this.saturation - 1);
            else
                this.hunger = Math.max(0, this.hunger - 1);
        }
    }
    /** Advance hunger pressure, regeneration, and starvation. */
    tick(dt) {
        this.addExhaustion(PASSIVE_EXHAUSTION * dt);
        if (this.health < this.maxHealth && this.hunger >= REGEN_HUNGER_THRESHOLD) {
            this.regenTimer += dt;
            if (this.regenTimer >= REGEN_INTERVAL) {
                this.regenTimer = 0;
                this.heal(1);
                this.addExhaustion(2); // regen costs food
            }
        }
        else {
            this.regenTimer = 0;
        }
        if (this.hunger <= 0 && this.health > 0) {
            this.starveTimer += dt;
            if (this.starveTimer >= STARVE_INTERVAL) {
                this.starveTimer = 0;
                this.damage(1);
            }
        }
        else {
            this.starveTimer = 0;
        }
    }
    respawn() {
        this.health = this.maxHealth;
        this.hunger = this.maxHunger;
        this.saturation = 5;
        this.exhaustion = 0;
        this.regenTimer = 0;
        this.starveTimer = 0;
    }
}
/** Fall damage in half-hearts from a landing speed, given gravity. ~3 blocks is safe. */
export function fallDamage(landingSpeed, gravity) {
    const height = (landingSpeed * landingSpeed) / (2 * gravity);
    return Math.max(0, Math.floor(height - 3));
}
