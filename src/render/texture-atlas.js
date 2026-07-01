import * as THREE from 'three';
export { AtlasLayout } from './atlas-layout.js';
function vnoise(x, y, seed) {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return n - Math.floor(n);
}
function fill(ctx, size, base, speckle, seed) {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
            const n = vnoise(x, y, seed);
            if (n < speckle) {
                ctx.fillStyle = `rgba(0,0,0,${(n / speckle) * 0.18})`;
                ctx.fillRect(x, y, 1, 1);
            }
        }
}
function transparent(c, s) { c.clearRect(0, 0, s, s); }
function iconBlob(c, s, fillCol, edge) {
    transparent(c, s);
    c.fillStyle = fillCol; c.strokeStyle = edge; c.lineWidth = Math.max(1, s / 16);
    c.beginPath(); c.ellipse(s * 0.5, s * 0.55, s * 0.3, s * 0.25, 0, 0, Math.PI * 2);
    c.fill(); c.stroke();
}
function oreFlecks(base, flecks, fleckCol, seed) {
    return (c, s) => {
        fill(c, s, base, 0.4, seed);
        c.fillStyle = fleckCol;
        for (const [px, py] of flecks)
            c.fillRect((px / 16) * s, (py / 16) * s, s / 7, s / 7);
    };
}
const TC = ['#9b6b3a', '#9a9a9a', '#e8e8e8', '#4af0e8', '#3a3a4a'];
function toolPainter(type, tier) {
    const col = TC[tier];
    return (c, s) => {
        transparent(c, s);
        if (type !== 'sword') {
            c.strokeStyle = '#6e4a2a'; c.lineWidth = Math.max(2, s / 9);
            c.beginPath(); c.moveTo(s * 0.3, s * 0.82); c.lineTo(s * 0.62, s * 0.38); c.stroke();
        }
        if (type === 'pickaxe') {
            c.strokeStyle = col; c.lineWidth = Math.max(2, s / 8);
            c.beginPath(); c.moveTo(s * 0.32, s * 0.34);
            c.quadraticCurveTo(s * 0.62, s * 0.12, s * 0.88, s * 0.34); c.stroke();
        } else if (type === 'axe') {
            c.fillStyle = col; c.beginPath();
            c.moveTo(s * 0.55, s * 0.16);
            c.quadraticCurveTo(s * 0.9, s * 0.22, s * 0.78, s * 0.5);
            c.lineTo(s * 0.58, s * 0.4); c.closePath(); c.fill();
        } else if (type === 'shovel') {
            c.fillStyle = col; c.beginPath();
            c.ellipse(s * 0.66, s * 0.28, s * 0.14, s * 0.2, 0, 0, Math.PI * 2); c.fill();
        } else if (type === 'sword') {
            c.strokeStyle = col; c.lineWidth = Math.max(2, s / 7);
            c.beginPath(); c.moveTo(s * 0.32, s * 0.82); c.lineTo(s * 0.74, s * 0.2); c.stroke();
        }
    };
}
// Tile painters in exact Tile-enum order.
export const TILE_PAINTERS = [
    /*  0 GrassTop     */ (c, s) => fill(c, s, '#5fb84f', 0.5, 1),
    /*  1 GrassSide    */ (c, s) => { fill(c, s, '#8b5a2b', 0.5, 2); c.fillStyle = '#5fb84f'; c.fillRect(0, 0, s, Math.max(3, Math.floor(s * 0.25))); c.fillStyle = '#6ec45a'; c.fillRect(0, Math.floor(s * 0.25), s, Math.max(2, Math.floor(s * 0.08))); },
    /*  2 Dirt         */ (c, s) => fill(c, s, '#8b5a2b', 0.5, 3),
    /*  3 Stone        */ (c, s) => fill(c, s, '#888888', 0.4, 4),
    /*  4 Sand         */ (c, s) => fill(c, s, '#dbd29b', 0.5, 5),
    /*  5 Water        */ (c, s) => fill(c, s, '#3a7bd5', 0.25, 6),
    /*  6 LogTop       */ (c, s) => { fill(c, s, '#b8895a', 0.3, 7); c.strokeStyle = 'rgba(80,50,20,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*  7 LogSide      */ (c, s) => fill(c, s, '#6e4a2a', 0.45, 8),
    /*  8 Leaves       */ (c, s) => fill(c, s, '#3f8f3a', 0.6, 9),
    /*  9 Bedrock      */ (c, s) => fill(c, s, '#4a4a4a', 0.5, 10),
    /* 10 CoalOre      */ oreFlecks('#888888', [[4,5],[9,3],[6,10],[11,9],[3,11]], '#1c1c1c', 4),
    /* 11 IronOre      */ oreFlecks('#888888', [[5,4],[10,6],[4,10],[11,11],[7,8]], '#c8966e', 4),
    /* 12 Cobblestone  */ (c, s) => { fill(c, s, '#7a7a7a', 0.45, 12); c.strokeStyle = 'rgba(40,40,40,0.5)'; c.lineWidth = Math.max(1, s/16); c.strokeRect(s*0.1,s*0.1,s*0.35,s*0.35); c.strokeRect(s*0.55,s*0.15,s*0.32,s*0.3); c.strokeRect(s*0.15,s*0.55,s*0.3,s*0.32); c.strokeRect(s*0.55,s*0.55,s*0.32,s*0.32); },
    /* 13 Plank        */ (c, s) => { fill(c, s, '#b5853f', 0.3, 13); c.strokeStyle = 'rgba(90,60,20,0.5)'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.moveTo(0,s*0.5); c.lineTo(s,s*0.5); c.moveTo(s*0.5,0); c.lineTo(s*0.5,s*0.5); c.stroke(); },
    /* 14 Coal         */ (c, s) => iconBlob(c, s, '#222222', '#000000'),
    /* 15 IronIngot    */ (c, s) => iconBlob(c, s, '#e8e8e8', '#b9966e'),
    /* 16 Stick        */ (c, s) => { transparent(c, s); c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(2, s/8); c.beginPath(); c.moveTo(s*0.35,s*0.8); c.lineTo(s*0.65,s*0.2); c.stroke(); },
    /* 17 WoodPickaxe  */ toolPainter('pickaxe', 0),
    /* 18 StonePickaxe */ toolPainter('pickaxe', 1),
    /* 19 IronPickaxe  */ toolPainter('pickaxe', 2),
    /* 20 DiamondPick  */ toolPainter('pickaxe', 3),
    /* 21 NetheritePick*/ toolPainter('pickaxe', 4),
    /* 22 WoodAxe      */ toolPainter('axe', 0),
    /* 23 StoneAxe     */ toolPainter('axe', 1),
    /* 24 IronAxe      */ toolPainter('axe', 2),
    /* 25 DiamondAxe   */ toolPainter('axe', 3),
    /* 26 NetheriteAxe */ toolPainter('axe', 4),
    /* 27 WoodShovel   */ toolPainter('shovel', 0),
    /* 28 StoneShovel  */ toolPainter('shovel', 1),
    /* 29 IronShovel   */ toolPainter('shovel', 2),
    /* 30 DiamondShovl */ toolPainter('shovel', 3),
    /* 31 NetheriteShv */ toolPainter('shovel', 4),
    /* 32 WoodSword    */ toolPainter('sword', 0),
    /* 33 StoneSword   */ toolPainter('sword', 1),
    /* 34 IronSword    */ toolPainter('sword', 2),
    /* 35 DiamondSword */ toolPainter('sword', 3),
    /* 36 NetheriteSwrd*/ toolPainter('sword', 4),
    /* 37 CraftingTable*/ (c, s) => { fill(c, s, '#b5853f', 0.3, 13); c.strokeStyle = 'rgba(60,40,15,0.8)'; c.lineWidth = Math.max(1, s/16); c.strokeRect(s*0.12,s*0.12,s*0.76,s*0.76); c.beginPath(); c.moveTo(s*0.5,s*0.12); c.lineTo(s*0.5,s*0.88); c.moveTo(s*0.12,s*0.5); c.lineTo(s*0.88,s*0.5); c.stroke(); },
    /* 38 Porkchop     */ (c, s) => { transparent(c, s); c.fillStyle = '#e89a9a'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.32,s*0.26,0,0,Math.PI*2); c.fill(); c.fillStyle = '#f5e0d0'; c.fillRect(s*0.42,s*0.12,s*0.16,s*0.3); },
    /* 39 Gravel       */ (c, s) => { fill(c, s, '#8a8282', 0.45, 31); c.fillStyle = '#6e6e6e'; for(const[px,py]of[[2,3],[8,1],[4,8],[10,6],[12,10],[1,12],[7,13]]){c.beginPath();c.arc((px/16)*s+s*0.06,(py/16)*s+s*0.06,s*0.06,0,Math.PI*2);c.fill();} },
    /* 40 Glass        */ (c, s) => { transparent(c, s); c.fillStyle = 'rgba(200,220,240,0.3)'; c.fillRect(0,0,s,s); c.strokeStyle = 'rgba(180,210,230,0.8)'; c.lineWidth = Math.max(1,s/16); c.strokeRect(0,0,s,s); },
    /* 41 DiamondOre   */ oreFlecks('#888888', [[3,4],[9,2],[5,9],[11,8],[7,12],[13,5]], '#4af0e8', 4),
    /* 42 GoldOre      */ oreFlecks('#888888', [[4,3],[10,5],[3,9],[8,11],[12,7]], '#f0d848', 4),
    /* 43 GlowstoneBlk */ (c, s) => { fill(c, s, '#d4a843', 0.4, 35); c.fillStyle = '#f0e070'; for(const[px,py]of[[3,3],[10,2],[5,8],[12,10],[2,12],[8,5]]){c.fillRect((px/16)*s,(py/16)*s,s/8,s/8);} },
    /* 44 Obsidian     */ (c, s) => fill(c, s, '#1a0a2e', 0.3, 36),
    /* 45 Netherrack   */ (c, s) => fill(c, s, '#6b2020', 0.5, 37),
    /* 46 SoulSand     */ (c, s) => fill(c, s, '#4a3a28', 0.5, 38),
    /* 47 Snow         */ (c, s) => fill(c, s, '#f0f0f8', 0.15, 39),
    /* 48 Ice          */ (c, s) => { fill(c, s, '#8ec8e8', 0.15, 40); c.strokeStyle = 'rgba(150,210,240,0.6)'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.2,s*0.1); c.lineTo(s*0.5,s*0.9); c.moveTo(s*0.6,s*0.2); c.lineTo(s*0.8,s*0.7); c.stroke(); },
    /* 49 Clay         */ (c, s) => fill(c, s, '#9ea4b0', 0.3, 41),
    /* 50 SandstoneTop */ (c, s) => fill(c, s, '#d4c488', 0.3, 42),
    /* 51 SandstoneSide*/ (c, s) => { fill(c, s, '#c4b478', 0.3, 43); c.strokeStyle = 'rgba(160,140,80,0.4)'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(0,s*0.35); c.lineTo(s,s*0.35); c.moveTo(0,s*0.65); c.lineTo(s,s*0.65); c.stroke(); },
    /* 52 StoneBrick   */ (c, s) => { fill(c, s, '#7a7a7a', 0.3, 44); c.strokeStyle = 'rgba(40,40,40,0.5)'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.02,s*0.02,s*0.47,s*0.47); c.strokeRect(s*0.51,s*0.02,s*0.47,s*0.47); c.strokeRect(s*0.02,s*0.51,s*0.47,s*0.47); c.strokeRect(s*0.51,s*0.51,s*0.47,s*0.47); },
    /* 53 Brick        */ (c, s) => { fill(c, s, '#a04030', 0.3, 45); c.strokeStyle = '#d0c8b0'; c.lineWidth = Math.max(1,s/16); for(let r=0;r<4;r++){const y=r*s/4;c.beginPath();c.moveTo(0,y);c.lineTo(s,y);c.stroke();const o=r%2===0?0:s/4;for(let col=0;col<3;col++){const x=col*s/2+o;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+s/4);c.stroke();}} },
    /* 54 FurnFront    */ (c, s) => { fill(c, s, '#7a7a7a', 0.4, 46); c.fillStyle = '#3a3a3a'; c.fillRect(s*0.25,s*0.35,s*0.5,s*0.45); c.strokeStyle = '#555'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.25,s*0.35,s*0.5,s*0.45); },
    /* 55 FurnSide     */ (c, s) => fill(c, s, '#7a7a7a', 0.4, 47),
    /* 56 FurnTop      */ (c, s) => fill(c, s, '#7a7a7a', 0.35, 48),
    /* 57 DkOakLogTop  */ (c, s) => { fill(c, s, '#3a2010', 0.3, 49); c.strokeStyle = 'rgba(60,30,10,0.6)'; c.beginPath(); c.arc(s/2,s/2,s*0.28,0,Math.PI*2); c.stroke(); },
    /* 58 DkOakLogSide */ (c, s) => fill(c, s, '#2a1508', 0.45, 50),
    /* 59 DarkLeaves   */ (c, s) => fill(c, s, '#1a4a1a', 0.6, 51),
    /* 60 Lava         */ (c, s) => fill(c, s, '#c04000', 0.5, 52),
    /* 61 TallGrass    */ (c, s) => { transparent(c, s); c.fillStyle = '#4a8a2a'; for(let i=0;i<5;i++){c.fillRect((2+i*3)/16*s,s*0.2,Math.max(1,s/16),s*0.6);} },
    /* 62 DeadBush     */ (c, s) => { transparent(c, s); c.strokeStyle = '#8a6a30'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.5,s*0.9); c.lineTo(s*0.5,s*0.2); c.moveTo(s*0.3,s*0.4); c.lineTo(s*0.5,s*0.3); c.moveTo(s*0.7,s*0.35); c.lineTo(s*0.5,s*0.25); c.stroke(); },
    /* 63 LapisOre     */ oreFlecks('#888888', [[4,4],[10,3],[6,10],[12,8],[3,12]], '#2040a0', 4),
    /* 64 RedstoneOre  */ oreFlecks('#888888', [[5,3],[11,6],[4,9],[9,11],[7,5]], '#cc2020', 4),
    /* 65 BookshelfSide*/ (c, s) => { fill(c, s, '#b5853f', 0.3, 13); c.fillStyle = '#a02020'; c.fillRect(s*0.1,s*0.15,s*0.15,s*0.7); c.fillStyle = '#2060a0'; c.fillRect(s*0.3,s*0.15,s*0.12,s*0.7); c.fillStyle = '#208020'; c.fillRect(s*0.47,s*0.15,s*0.18,s*0.7); c.fillStyle = '#c0a020'; c.fillRect(s*0.7,s*0.15,s*0.15,s*0.7); },
    /* 66 BookshelfTop */ (c, s) => fill(c, s, '#b5853f', 0.3, 13),
    /* 67 GoldBlock    */ (c, s) => fill(c, s, '#f0d040', 0.3, 59),
    /* 68 DiamondBlock */ (c, s) => fill(c, s, '#40e0d0', 0.3, 60),
    /* 69 IronBlock    */ (c, s) => fill(c, s, '#d8d8d8', 0.25, 61),
    /* 70 Sponge       */ (c, s) => fill(c, s, '#c0c040', 0.5, 62),
    /* 71 Prismarine   */ (c, s) => fill(c, s, '#60a0a0', 0.4, 63),
    /* 72 MelonSide    */ (c, s) => { fill(c, s, '#4a8a20', 0.3, 64); c.strokeStyle = 'rgba(30,60,10,0.6)'; c.lineWidth = Math.max(1,s/16); for(let i=1;i<4;i++){c.beginPath();c.moveTo(i*s/4,0);c.lineTo(i*s/4,s);c.stroke();} },
    /* 73 MelonTop     */ (c, s) => { fill(c, s, '#4a8a20', 0.3, 65); c.strokeStyle = 'rgba(30,60,10,0.4)'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.arc(s/2,s/2,s*0.25,0,Math.PI*2); c.stroke(); },
    /* 74 PumpkinSide  */ (c, s) => fill(c, s, '#c07020', 0.35, 66),
    /* 75 PumpkinTop   */ (c, s) => { fill(c, s, '#a06020', 0.3, 67); c.strokeStyle = 'rgba(80,40,10,0.5)'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.arc(s/2,s/2,s*0.2,0,Math.PI*2); c.stroke(); },
    /* 76 CactusSide   */ (c, s) => { fill(c, s, '#2a8a2a', 0.35, 68); c.strokeStyle = 'rgba(10,60,10,0.4)'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.3,0); c.lineTo(s*0.3,s); c.moveTo(s*0.7,0); c.lineTo(s*0.7,s); c.stroke(); },
    /* 77 CactusTop    */ (c, s) => fill(c, s, '#2a8a2a', 0.3, 69),
    /* 78 EnchantTable  */ (c, s) => { fill(c, s, '#1a0a2e', 0.3, 70); c.fillStyle = '#40e0d0'; c.beginPath(); c.arc(s/2,s/2,s*0.15,0,Math.PI*2); c.fill(); },
    /* 79 EndStone     */ (c, s) => fill(c, s, '#e8e0c0', 0.3, 71),
    /* 80 EnderChestFr */ (c, s) => { fill(c, s, '#1a0a2e', 0.3, 72); c.fillStyle = '#40e0d0'; c.fillRect(s*0.3,s*0.35,s*0.4,s*0.05); },
    /* 81 EnderChestSd */ (c, s) => fill(c, s, '#1a0a2e', 0.3, 73),
    /* 82 Diamond      */ (c, s) => iconBlob(c, s, '#40e0d0', '#20a0a0'),
    /* 83 GoldIngot    */ (c, s) => iconBlob(c, s, '#f0d040', '#b09020'),
    /* 84 NetheriteIng */ (c, s) => iconBlob(c, s, '#3a3a4a', '#1a1a2a'),
    /* 85 Bow          */ (c, s) => { transparent(c, s); c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(2,s/9); c.beginPath(); c.arc(s*0.3,s*0.5,s*0.35,-0.8,0.8); c.stroke(); c.strokeStyle = '#aaa'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.3+s*0.35*Math.cos(-0.8),s*0.5+s*0.35*Math.sin(-0.8)); c.lineTo(s*0.3+s*0.35*Math.cos(0.8),s*0.5+s*0.35*Math.sin(0.8)); c.stroke(); },
    /* 86 Arrow         */ (c, s) => { transparent(c, s); c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(2,s/10); c.beginPath(); c.moveTo(s*0.3,s*0.7); c.lineTo(s*0.7,s*0.3); c.stroke(); c.fillStyle = '#aaa'; c.beginPath(); c.moveTo(s*0.7,s*0.3); c.lineTo(s*0.6,s*0.35); c.lineTo(s*0.65,s*0.25); c.fill(); },
    /* 87 Flint        */ (c, s) => iconBlob(c, s, '#4a4a4a', '#2a2a2a'),
    /* 88 Leather      */ (c, s) => iconBlob(c, s, '#a06030', '#704020'),
    /* 89 String       */ (c, s) => { transparent(c, s); c.strokeStyle = '#ddd'; c.lineWidth = Math.max(1,s/12); c.beginPath(); c.moveTo(s*0.2,s*0.3); c.quadraticCurveTo(s*0.5,s*0.1,s*0.8,s*0.3); c.quadraticCurveTo(s*0.5,s*0.5,s*0.2,s*0.3); c.stroke(); },
    /* 90 Bone         */ (c, s) => { transparent(c, s); c.strokeStyle = '#e8e0d0'; c.lineWidth = Math.max(3,s/5); c.lineCap = 'round'; c.beginPath(); c.moveTo(s*0.3,s*0.7); c.lineTo(s*0.7,s*0.3); c.stroke(); c.lineCap = 'butt'; },
    /* 91 Gunpowder    */ (c, s) => { transparent(c, s); c.fillStyle = '#3a3a3a'; for(const[px,py]of[[4,4],[8,3],[6,8],[10,7],[5,12],[9,11]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.04,0,Math.PI*2);c.fill();} },
    /* 92 Bread        */ (c, s) => { transparent(c, s); c.fillStyle = '#d4a040'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.35,s*0.22,0,0,Math.PI*2); c.fill(); c.fillStyle = '#e8c060'; c.fillRect(s*0.2,s*0.45,s*0.6,s*0.15); },
    /* 93 Steak        */ (c, s) => { transparent(c, s); c.fillStyle = '#a04030'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.32,s*0.25,0,0,Math.PI*2); c.fill(); c.fillStyle = '#d08060'; c.fillRect(s*0.2,s*0.45,s*0.3,s*0.12); },
    /* 94 BeefRaw      */ (c, s) => { transparent(c, s); c.fillStyle = '#c05040'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.3,s*0.24,0,0,Math.PI*2); c.fill(); c.fillStyle = '#e0e0e0'; c.fillRect(s*0.35,s*0.4,s*0.15,s*0.08); },
    /* 95 ChickenRaw   */ (c, s) => { transparent(c, s); c.fillStyle = '#e0b0a0'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.28,s*0.22,0,0,Math.PI*2); c.fill(); },
    /* 96 CookedChick  */ (c, s) => { transparent(c, s); c.fillStyle = '#c08050'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.28,s*0.22,0,0,Math.PI*2); c.fill(); },
    /* 97 Shield       */ (c, s) => { transparent(c, s); c.fillStyle = '#8a6030'; c.beginPath(); c.moveTo(s*0.2,s*0.15); c.lineTo(s*0.8,s*0.15); c.lineTo(s*0.8,s*0.6); c.lineTo(s*0.5,s*0.9); c.lineTo(s*0.2,s*0.6); c.closePath(); c.fill(); c.strokeStyle = '#604020'; c.lineWidth = Math.max(1,s/16); c.stroke(); },
    /* 98 Bucket       */ (c, s) => { transparent(c, s); c.strokeStyle = '#aaa'; c.lineWidth = Math.max(2,s/8); c.beginPath(); c.moveTo(s*0.25,s*0.3); c.lineTo(s*0.2,s*0.8); c.lineTo(s*0.8,s*0.8); c.lineTo(s*0.75,s*0.3); c.stroke(); },
    /* 99 FlintSteel   */ (c, s) => { transparent(c, s); c.fillStyle = '#888'; c.fillRect(s*0.35,s*0.4,s*0.35,s*0.3); c.fillStyle = '#f80'; c.beginPath(); c.arc(s*0.5,s*0.25,s*0.1,0,Math.PI*2); c.fill(); },
    /*100 GoldenApple  */ (c, s) => { transparent(c, s); c.fillStyle = '#f0d040'; c.beginPath(); c.arc(s*0.5,s*0.55,s*0.25,0,Math.PI*2); c.fill(); c.fillStyle = '#2a8a2a'; c.fillRect(s*0.45,s*0.15,s*0.1,s*0.15); },
    /*101 EnderPearl   */ (c, s) => iconBlob(c, s, '#20a060', '#106040'),
    /*102 BlazeRod     */ (c, s) => { transparent(c, s); c.strokeStyle = '#f0a020'; c.lineWidth = Math.max(3,s/5); c.beginPath(); c.moveTo(s*0.3,s*0.8); c.lineTo(s*0.7,s*0.2); c.stroke(); },
    /*103 NetherStar   */ (c, s) => { transparent(c, s); c.fillStyle = '#fff'; c.beginPath(); for(let i=0;i<5;i++){const a=i*2*Math.PI/5-Math.PI/2;const r=i%2===0?s*0.35:s*0.15;const method=i===0?'moveTo':'lineTo';c[method](s*0.5+r*Math.cos(a),s*0.5+r*Math.sin(a));} c.closePath(); c.fill(); },
    /*104 Compass      */ (c, s) => { transparent(c, s); c.strokeStyle = '#aaa'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.arc(s*0.5,s*0.5,s*0.35,0,Math.PI*2); c.stroke(); c.fillStyle = '#c02020'; c.beginPath(); c.moveTo(s*0.5,s*0.18); c.lineTo(s*0.45,s*0.5); c.lineTo(s*0.55,s*0.5); c.closePath(); c.fill(); },
    /*105 Wool          */ (c, s) => fill(c, s, '#e8e0e0', 0.2, 105),
    /*106 Feather      */ (c, s) => { transparent(c, s); c.strokeStyle = '#ddd'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.3,s*0.8); c.lineTo(s*0.7,s*0.2); c.stroke(); c.fillStyle = '#eee'; c.beginPath(); c.moveTo(s*0.7,s*0.2); c.quadraticCurveTo(s*0.85,s*0.35,s*0.5,s*0.5); c.fill(); },
    /*107 RawMutton    */ (c, s) => { transparent(c, s); c.fillStyle = '#c05050'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.3,s*0.24,0,0,Math.PI*2); c.fill(); },
    /*108 CookedMutton */ (c, s) => { transparent(c, s); c.fillStyle = '#8a5030'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.3,s*0.24,0,0,Math.PI*2); c.fill(); },
    /*109 CookedPork   */ (c, s) => { transparent(c, s); c.fillStyle = '#b07040'; c.beginPath(); c.ellipse(s*0.5,s*0.55,s*0.32,s*0.26,0,0,Math.PI*2); c.fill(); },
    /*110 Cookie       */ (c, s) => { transparent(c, s); c.fillStyle = '#c09050'; c.beginPath(); c.arc(s*0.5,s*0.5,s*0.3,0,Math.PI*2); c.fill(); c.fillStyle = '#603020'; for(const[px,py]of[[6,6],[10,8],[7,10]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.04,0,Math.PI*2);c.fill();} },
    /*111 MelonSlice   */ (c, s) => { transparent(c, s); c.fillStyle = '#c04030'; c.beginPath(); c.arc(s*0.5,s*0.55,s*0.3,0,Math.PI); c.fill(); c.fillStyle = '#4a8a20'; c.fillRect(s*0.2,s*0.55,s*0.6,s*0.05); },
    /*112 Carrot       */ (c, s) => { transparent(c, s); c.fillStyle = '#e08020'; c.beginPath(); c.moveTo(s*0.5,s*0.8); c.lineTo(s*0.35,s*0.3); c.lineTo(s*0.65,s*0.3); c.closePath(); c.fill(); c.fillStyle = '#2a8a2a'; c.fillRect(s*0.42,s*0.15,s*0.16,s*0.18); },
    /*113 Potato       */ (c, s) => iconBlob(c, s, '#c0a060', '#8a7040'),
    /*114 BakedPotato  */ (c, s) => iconBlob(c, s, '#d4b070', '#a08040'),
    /*115 Beetroot     */ (c, s) => { transparent(c, s); c.fillStyle = '#a01020'; c.beginPath(); c.arc(s*0.5,s*0.55,s*0.22,0,Math.PI*2); c.fill(); c.fillStyle = '#2a6a1a'; c.fillRect(s*0.45,s*0.2,s*0.1,s*0.18); },
    /*116 NetherWart   */ (c, s) => { transparent(c, s); c.fillStyle = '#801020'; for(const[px,py]of([[5,10],[8,8],[11,10]])){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.07,0,Math.PI*2);c.fill();} c.strokeStyle = '#401010'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.35,s*0.9); c.lineTo(s*0.5,s*0.4); c.stroke(); },
    /*117 GhastTear    */ (c, s) => iconBlob(c, s, '#e0e8f0', '#a0b0c0'),
    /*118 BlazePowder  */ (c, s) => { transparent(c, s); c.fillStyle = '#f0a020'; for(const[px,py]of[[5,5],[10,6],[7,10],[11,10]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.05,0,Math.PI*2);c.fill();} },
    /*119 Shears       */ (c, s) => { transparent(c, s); c.strokeStyle = '#aaa'; c.lineWidth = Math.max(2,s/9); c.beginPath(); c.arc(s*0.35,s*0.45,s*0.2,0.5,Math.PI*2); c.stroke(); c.beginPath(); c.arc(s*0.65,s*0.45,s*0.2,Math.PI,Math.PI*3); c.stroke(); },
    /*120 Beacon       */ (c, s) => { fill(c, s, '#7acaff', 0.2, 120); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(s*0.5,s*0.2); c.lineTo(s*0.62,s*0.38); c.lineTo(s*0.5,s*0.56); c.lineTo(s*0.38,s*0.38); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.moveTo(s*0.5,s*0.44); c.lineTo(s*0.58,s*0.56); c.lineTo(s*0.5,s*0.68); c.lineTo(s*0.42,s*0.56); c.closePath(); c.fill(); },
    /*121 Lectern      */ (c, s) => { fill(c, s, '#8b5a2b', 0.4, 121); c.fillStyle = '#2a2a2a'; c.fillRect(s*0.15,s*0.15,s*0.7,s*0.2); c.strokeStyle = '#1a1a1a'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.15,s*0.15,s*0.7,s*0.2); },
    /*122 SmithingTable*/ (c, s) => { fill(c, s, '#555555', 0.35, 122); c.fillStyle = '#333333'; c.fillRect(s*0.3,s*0.2,s*0.4,s*0.15); c.fillRect(s*0.4,s*0.35,s*0.2,s*0.2); c.fillStyle = '#777777'; c.fillRect(s*0.35,s*0.22,s*0.3,s*0.02); },
    /*123 BrewingStand */ (c, s) => { fill(c, s, '#888888', 0.3, 123); c.fillStyle = '#e04020'; c.beginPath(); c.arc(s*0.3,s*0.45,s*0.08,0,Math.PI*2); c.fill(); c.fillStyle = '#f0a020'; c.beginPath(); c.arc(s*0.5,s*0.35,s*0.08,0,Math.PI*2); c.fill(); c.fillStyle = '#2060c0'; c.beginPath(); c.arc(s*0.7,s*0.45,s*0.08,0,Math.PI*2); c.fill(); c.strokeStyle = '#666'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.5,s*0.6); c.lineTo(s*0.5,s*0.85); c.stroke(); },
    /*124 PistonFace   */ (c, s) => { fill(c, s, '#b5853f', 0.3, 124); c.strokeStyle = '#6a4a20'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.2,s*0.2,s*0.6,s*0.6); c.fillStyle = '#6a4a20'; c.beginPath(); c.moveTo(s*0.5,s*0.25); c.lineTo(s*0.6,s*0.35); c.lineTo(s*0.4,s*0.35); c.closePath(); c.fill(); c.beginPath(); c.moveTo(s*0.5,s*0.75); c.lineTo(s*0.6,s*0.65); c.lineTo(s*0.4,s*0.65); c.closePath(); c.fill(); },
    /*125 PistonSide   */ (c, s) => { fill(c, s, '#888888', 0.3, 125); c.fillStyle = '#b5853f'; c.fillRect(s*0.15,s*0.15,s*0.7,s*0.25); c.strokeStyle = '#6a4a20'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.15,s*0.15,s*0.7,s*0.25); },
    /*126 ObserverFace */ (c, s) => { fill(c, s, '#888888', 0.3, 126); c.fillStyle = '#cc2020'; c.beginPath(); c.arc(s*0.5,s*0.5,s*0.12,0,Math.PI*2); c.fill(); c.fillStyle = '#ff4040'; c.beginPath(); c.arc(s*0.46,s*0.46,s*0.04,0,Math.PI*2); c.fill(); },
    /*127 DispenserFace*/ (c, s) => { fill(c, s, '#7a7a7a', 0.4, 127); c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(s*0.5,s*0.5,s*0.15,0,Math.PI*2); c.fill(); c.strokeStyle = '#555'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.arc(s*0.5,s*0.5,s*0.15,0,Math.PI*2); c.stroke(); },
    /*128 Hopper       */ (c, s) => { fill(c, s, '#4a4a4a', 0.3, 128); c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(s*0.15,s*0.15); c.lineTo(s*0.85,s*0.15); c.lineTo(s*0.6,s*0.5); c.lineTo(s*0.4,s*0.5); c.closePath(); c.fill(); c.fillRect(s*0.35,s*0.5,s*0.3,s*0.35); },
    /*129 RedstoneLampOff*/(c, s) => { fill(c, s, '#5a4a3a', 0.35, 129); c.fillStyle = '#4a3a2a'; c.fillRect(s*0.2,s*0.2,s*0.6,s*0.6); c.strokeStyle = '#3a2a1a'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.2,s*0.2,s*0.6,s*0.6); },
    /*130 RedstoneLampOn */(c, s) => { fill(c, s, '#ffaa22', 0.2, 130); c.fillStyle = '#ffe060'; c.fillRect(s*0.25,s*0.25,s*0.5,s*0.5); c.fillStyle = 'rgba(255,240,100,0.5)'; c.beginPath(); c.arc(s*0.5,s*0.5,s*0.3,0,Math.PI*2); c.fill(); },
    /*131 Anvil        */ (c, s) => { fill(c, s, '#5a5a5a', 0.3, 131); c.fillStyle = '#3a3a3a'; c.fillRect(s*0.1,s*0.15,s*0.8,s*0.2); c.fillRect(s*0.2,s*0.35,s*0.6,s*0.15); c.fillRect(s*0.35,s*0.5,s*0.3,s*0.35); c.strokeStyle = '#2a2a2a'; c.lineWidth = Math.max(1,s/16); c.strokeRect(s*0.1,s*0.15,s*0.8,s*0.2); },
    /*132 BarrelSide   */ (c, s) => { fill(c, s, '#b5853f', 0.3, 132); c.strokeStyle = '#5a5a5a'; c.lineWidth = Math.max(2,s/10); c.beginPath(); c.moveTo(0,s*0.25); c.lineTo(s,s*0.25); c.moveTo(0,s*0.75); c.lineTo(s,s*0.75); c.stroke(); },
    /*133 BarrelTop    */ (c, s) => { fill(c, s, '#b5853f', 0.3, 133); c.strokeStyle = '#5a5a5a'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.arc(s/2,s/2,s*0.4,0,Math.PI*2); c.stroke(); },
    /*134 SmokerSide   */ (c, s) => { fill(c, s, '#7a7a7a', 0.35, 134); c.strokeStyle = '#333'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.2,s*0.3); c.lineTo(s*0.8,s*0.3); c.moveTo(s*0.2,s*0.5); c.lineTo(s*0.8,s*0.5); c.moveTo(s*0.2,s*0.7); c.lineTo(s*0.8,s*0.7); c.stroke(); },
    /*135 BlastFurnSide*/ (c, s) => { fill(c, s, '#555555', 0.35, 135); c.strokeStyle = '#f0a020'; c.lineWidth = Math.max(1,s/16); c.beginPath(); c.moveTo(s*0.15,s*0.4); c.lineTo(s*0.85,s*0.4); c.moveTo(s*0.15,s*0.6); c.lineTo(s*0.85,s*0.6); c.stroke(); c.fillStyle = 'rgba(240,160,32,0.25)'; c.fillRect(s*0.15,s*0.4,s*0.7,s*0.2); },
    /*136 StonecutTop  */ (c, s) => { fill(c, s, '#888888', 0.3, 136); c.strokeStyle = '#444'; c.lineWidth = Math.max(2,s/10); c.beginPath(); c.moveTo(s*0.15,s*0.5); c.lineTo(s*0.85,s*0.5); c.stroke(); c.fillStyle = '#666'; c.fillRect(s*0.15,s*0.45,s*0.7,s*0.04); for(let i=0;i<6;i++){c.beginPath();c.arc(s*0.2+i*s*0.12,s*0.5,s*0.015,0,Math.PI*2);c.fill();} },
    /*137 Campfire     */ (c, s) => { fill(c, s, '#5a3a20', 0.4, 137); c.fillStyle = '#3a2010'; c.fillRect(s*0.2,s*0.7,s*0.6,s*0.08); c.fillRect(s*0.3,s*0.78,s*0.4,s*0.06); c.fillStyle = '#f0a020'; c.beginPath(); c.moveTo(s*0.5,s*0.15); c.quadraticCurveTo(s*0.65,s*0.35,s*0.5,s*0.55); c.quadraticCurveTo(s*0.35,s*0.35,s*0.5,s*0.15); c.fill(); c.fillStyle = '#ff6020'; c.beginPath(); c.moveTo(s*0.5,s*0.25); c.quadraticCurveTo(s*0.58,s*0.4,s*0.5,s*0.5); c.quadraticCurveTo(s*0.42,s*0.4,s*0.5,s*0.25); c.fill(); },
    /*138 RedstoneDust */ (c, s) => { fill(c, s, '#888888', 0.4, 138); c.strokeStyle = '#cc2020'; c.lineWidth = Math.max(2, s/8); c.beginPath(); c.moveTo(s*0.5, s*0.2); c.lineTo(s*0.5, s*0.8); c.moveTo(s*0.2, s*0.5); c.lineTo(s*0.8, s*0.5); c.stroke(); c.fillStyle = '#ff4040'; c.beginPath(); c.arc(s*0.5, s*0.5, s*0.08, 0, Math.PI*2); c.fill(); },
    /*139 RedstoneTorch*/ (c, s) => { transparent(c, s); c.strokeStyle = '#4a3020'; c.lineWidth = Math.max(2, s/10); c.beginPath(); c.moveTo(s*0.5, s*0.9); c.lineTo(s*0.5, s*0.35); c.stroke(); c.fillStyle = '#cc2020'; c.beginPath(); c.arc(s*0.5, s*0.28, s*0.12, 0, Math.PI*2); c.fill(); c.fillStyle = '#ff6040'; c.beginPath(); c.arc(s*0.5, s*0.25, s*0.06, 0, Math.PI*2); c.fill(); },
    /*140 TripwireHook */ (c, s) => { transparent(c, s); c.strokeStyle = '#8a8a8a'; c.lineWidth = Math.max(2, s/10); c.beginPath(); c.moveTo(s*0.3, s*0.5); c.lineTo(s*0.7, s*0.5); c.lineTo(s*0.7, s*0.3); c.stroke(); c.fillStyle = '#aaa'; c.fillRect(s*0.65, s*0.25, s*0.1, s*0.1); },
    /*141 Book         */ (c, s) => { transparent(c, s); c.fillStyle = '#8b4513'; c.fillRect(s*0.15, s*0.15, s*0.7, s*0.7); c.fillStyle = '#f5f0e0'; c.fillRect(s*0.2, s*0.2, s*0.6, s*0.6); c.fillStyle = '#6b3010'; c.fillRect(s*0.15, s*0.15, s*0.12, s*0.7); c.strokeStyle = '#6b3010'; c.lineWidth = Math.max(1, s/16); c.strokeRect(s*0.15, s*0.15, s*0.7, s*0.7); },
    /*142 Apple        */ (c, s) => { transparent(c, s); c.fillStyle = '#cc2020'; c.beginPath(); c.arc(s*0.5, s*0.55, s*0.28, 0, Math.PI*2); c.fill(); c.fillStyle = '#2a7a2a'; c.fillRect(s*0.46, s*0.18, s*0.08, s*0.14); c.fillRect(s*0.54, s*0.22, s*0.1, s*0.06); },
    /*143 Wheat        */ (c, s) => { transparent(c, s); c.strokeStyle = '#8a7a30'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.moveTo(s*0.3, s*0.9); c.lineTo(s*0.3, s*0.2); c.moveTo(s*0.5, s*0.9); c.lineTo(s*0.5, s*0.15); c.moveTo(s*0.7, s*0.9); c.lineTo(s*0.7, s*0.2); c.stroke(); c.fillStyle = '#d4b040'; for(const[px,py]of[[3,3],[5,2],[7,3]]){c.beginPath();c.ellipse((px/16)*s,(py/16)*s,s*0.06,s*0.1,0,0,Math.PI*2);c.fill();} },
    /*144 Egg          */ (c, s) => { transparent(c, s); c.fillStyle = '#f0ece0'; c.beginPath(); c.ellipse(s*0.5, s*0.55, s*0.25, s*0.3, 0, 0, Math.PI*2); c.fill(); c.strokeStyle = '#c8c0b0'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.ellipse(s*0.5, s*0.55, s*0.25, s*0.3, 0, 0, Math.PI*2); c.stroke(); },
    /*145 Sugar        */ (c, s) => { transparent(c, s); c.fillStyle = '#f8f8f0'; c.fillRect(s*0.2, s*0.4, s*0.6, s*0.4); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(s*0.2, s*0.4); c.lineTo(s*0.5, s*0.15); c.lineTo(s*0.8, s*0.4); c.closePath(); c.fill(); c.fillStyle = '#e8e8e0'; for(const[px,py]of[[5,7],[8,8],[6,9],[10,7]]){c.fillRect((px/16)*s,(py/16)*s,s*0.04,s*0.04);} },
    /*146 Quartz       */ (c, s) => { transparent(c, s); c.fillStyle = '#e8e8e8'; c.beginPath(); c.moveTo(s*0.5, s*0.1); c.lineTo(s*0.7, s*0.35); c.lineTo(s*0.65, s*0.7); c.lineTo(s*0.35, s*0.7); c.lineTo(s*0.3, s*0.35); c.closePath(); c.fill(); c.strokeStyle = '#c0c0c0'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.moveTo(s*0.5, s*0.1); c.lineTo(s*0.7, s*0.35); c.lineTo(s*0.65, s*0.7); c.lineTo(s*0.35, s*0.7); c.lineTo(s*0.3, s*0.35); c.closePath(); c.stroke(); },
    /*147 EyeOfEnder   */ (c, s) => { transparent(c, s); c.fillStyle = '#20a060'; c.beginPath(); c.arc(s*0.5, s*0.5, s*0.3, 0, Math.PI*2); c.fill(); c.fillStyle = '#101010'; c.beginPath(); c.arc(s*0.5, s*0.5, s*0.12, 0, Math.PI*2); c.fill(); c.fillStyle = '#40ff80'; c.beginPath(); c.arc(s*0.46, s*0.46, s*0.04, 0, Math.PI*2); c.fill(); },
    /*148 NautilusShell */ (c, s) => { transparent(c, s); c.fillStyle = '#e0c0a0'; c.beginPath(); c.arc(s*0.45, s*0.5, s*0.3, 0, Math.PI*2); c.fill(); c.strokeStyle = '#b09070'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.arc(s*0.45, s*0.5, s*0.3, 0, Math.PI*2); c.stroke(); c.beginPath(); c.arc(s*0.45, s*0.5, s*0.2, 0, Math.PI*2); c.stroke(); c.beginPath(); c.arc(s*0.45, s*0.5, s*0.1, 0, Math.PI*2); c.stroke(); },
    /*149 HeartOfSea   */ (c, s) => { transparent(c, s); c.fillStyle = '#2080a0'; c.beginPath(); c.moveTo(s*0.5, s*0.8); c.bezierCurveTo(s*0.1, s*0.55, s*0.1, s*0.2, s*0.5, s*0.3); c.bezierCurveTo(s*0.9, s*0.2, s*0.9, s*0.55, s*0.5, s*0.8); c.fill(); c.fillStyle = '#40c0e0'; c.beginPath(); c.arc(s*0.42, s*0.4, s*0.06, 0, Math.PI*2); c.fill(); },
    /*150 EndCrystal  */ (c, s) => { transparent(c, s); c.fillStyle = '#7030a0'; c.beginPath(); c.moveTo(s*0.5, s*0.1); c.lineTo(s*0.7, s*0.35); c.lineTo(s*0.6, s*0.7); c.lineTo(s*0.4, s*0.7); c.lineTo(s*0.3, s*0.35); c.closePath(); c.fill(); c.fillStyle = 'rgba(180,120,255,0.5)'; c.beginPath(); c.arc(s*0.5, s*0.45, s*0.15, 0, Math.PI*2); c.fill(); c.strokeStyle = '#9060c0'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.moveTo(s*0.5, s*0.1); c.lineTo(s*0.7, s*0.35); c.lineTo(s*0.6, s*0.7); c.lineTo(s*0.4, s*0.7); c.lineTo(s*0.3, s*0.35); c.closePath(); c.stroke(); },
    /*151 Banner       */ (c, s) => { transparent(c, s); c.strokeStyle = '#6a4a20'; c.lineWidth = Math.max(2, s/10); c.beginPath(); c.moveTo(s*0.3, s*0.1); c.lineTo(s*0.3, s*0.9); c.stroke(); c.fillStyle = '#cc2020'; c.fillRect(s*0.3, s*0.1, s*0.5, s*0.4); c.strokeStyle = '#8a1010'; c.lineWidth = Math.max(1, s/16); c.strokeRect(s*0.3, s*0.1, s*0.5, s*0.4); },
    /*152 Painting     */ (c, s) => { fill(c, s, '#8b6040', 0.3, 152); c.fillStyle = '#4080c0'; c.fillRect(s*0.15, s*0.15, s*0.7, s*0.55); c.strokeStyle = '#5a3a1a'; c.lineWidth = Math.max(2, s/10); c.strokeRect(s*0.12, s*0.12, s*0.76, s*0.61); },
    /*153 ItemFrame    */ (c, s) => { fill(c, s, '#b5853f', 0.3, 153); c.fillStyle = '#8b6040'; c.fillRect(s*0.1, s*0.1, s*0.8, s*0.8); c.fillStyle = '#d4b888'; c.fillRect(s*0.2, s*0.2, s*0.6, s*0.6); c.strokeStyle = '#6a4020'; c.lineWidth = Math.max(2, s/10); c.strokeRect(s*0.1, s*0.1, s*0.8, s*0.8); },
    /*154 Boat         */ (c, s) => { transparent(c, s); c.fillStyle = '#8b6040'; c.beginPath(); c.moveTo(s*0.1, s*0.5); c.lineTo(s*0.2, s*0.75); c.lineTo(s*0.8, s*0.75); c.lineTo(s*0.9, s*0.5); c.closePath(); c.fill(); c.fillStyle = '#a07050'; c.fillRect(s*0.2, s*0.45, s*0.6, s*0.08); c.strokeStyle = '#6a4020'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.moveTo(s*0.1, s*0.5); c.lineTo(s*0.2, s*0.75); c.lineTo(s*0.8, s*0.75); c.lineTo(s*0.9, s*0.5); c.closePath(); c.stroke(); },
    /*155 Torch        */ (c, s) => { transparent(c, s); c.strokeStyle = '#6a4a20'; c.lineWidth = Math.max(2, s/10); c.beginPath(); c.moveTo(s*0.5, s*0.95); c.lineTo(s*0.5, s*0.35); c.stroke(); c.fillStyle = '#f0a020'; c.beginPath(); c.arc(s*0.5, s*0.28, s*0.14, 0, Math.PI*2); c.fill(); c.fillStyle = '#ffe040'; c.beginPath(); c.arc(s*0.5, s*0.25, s*0.07, 0, Math.PI*2); c.fill(); },
    /*156 CherryLog    */ (c, s) => fill(c, s, '#b5656a', 0.45, 156),
    /*157 CherryLeaves */ (c, s) => fill(c, s, '#f0a0b0', 0.6, 157),
    /*158 CherryLogTop */ (c, s) => { fill(c, s, '#d4a0a0', 0.3, 158); c.strokeStyle = 'rgba(140,60,70,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*159 MangroveLog  */ (c, s) => fill(c, s, '#8b4040', 0.45, 159),
    /*160 MangroveLeaves*/ (c, s) => fill(c, s, '#2a6a30', 0.6, 160),
    /*161 MangroveLogTop*/ (c, s) => { fill(c, s, '#a05050', 0.3, 161); c.strokeStyle = 'rgba(100,30,30,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*162 AcaciaLog    */ (c, s) => fill(c, s, '#a06030', 0.45, 162),
    /*163 AcaciaLeaves */ (c, s) => fill(c, s, '#6a8a30', 0.6, 163),
    /*164 AcaciaLogTop */ (c, s) => { fill(c, s, '#b07040', 0.3, 164); c.strokeStyle = 'rgba(120,50,20,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*165 SpruceLog    */ (c, s) => fill(c, s, '#4a3020', 0.45, 165),
    /*166 SpruceLeaves */ (c, s) => fill(c, s, '#2a5a20', 0.6, 166),
    /*167 SpruceLogTop */ (c, s) => { fill(c, s, '#6a5030', 0.3, 167); c.strokeStyle = 'rgba(60,30,10,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*168 BirchLog     */ (c, s) => { fill(c, s, '#e8e0d0', 0.4, 168); c.fillStyle = '#2a2a2a'; for(const[px,py]of[[3,2],[7,5],[4,9],[10,4],[8,11],[2,7],[12,10]]){c.fillRect((px/16)*s,(py/16)*s,s/8,s/8);} },
    /*169 BirchLeaves  */ (c, s) => fill(c, s, '#70b050', 0.6, 169),
    /*170 BirchLogTop  */ (c, s) => { fill(c, s, '#d8d0b0', 0.3, 170); c.strokeStyle = 'rgba(100,90,60,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*171 BambooBlock  */ (c, s) => fill(c, s, '#b0b040', 0.35, 171),
    /*172 CocoaBlock   */ (c, s) => fill(c, s, '#8b5a2b', 0.4, 172),
    /*173 LilyPad     */ (c, s) => { fill(c, s, '#3a8a30', 0.3, 173); c.strokeStyle = 'rgba(20,60,20,0.5)'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.moveTo(s*0.5, s*0.1); c.lineTo(s*0.5, s*0.9); c.stroke(); },
    /*174 Mycelium    */ (c, s) => fill(c, s, '#8a7a8a', 0.4, 174),
    /*175 MyceliumTop */ (c, s) => { fill(c, s, '#9a8a9a', 0.5, 175); c.fillStyle = '#b0a0b0'; for(const[px,py]of[[3,4],[8,2],[5,9],[11,7],[2,12]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.04,0,Math.PI*2);c.fill();} },
    /*176 Podzol      */ (c, s) => fill(c, s, '#5a4030', 0.5, 176),
    /*177 PodzolTop   */ (c, s) => { fill(c, s, '#6a5040', 0.4, 177); c.fillStyle = '#4a8a40'; for(const[px,py]of[[4,3],[9,6],[6,10],[12,4],[2,8]]){c.fillRect((px/16)*s,(py/16)*s,s/10,s/10);} },
    /*178 RedSand     */ (c, s) => fill(c, s, '#c07040', 0.5, 178),
    /*179 Terracotta  */ (c, s) => fill(c, s, '#b06050', 0.35, 179),
    /*180 Blackstone  */ (c, s) => fill(c, s, '#2a2a2a', 0.3, 180),
    /*181 Basalt      */ (c, s) => fill(c, s, '#4a4a4a', 0.3, 181),
    /*182 WarpedStem  */ (c, s) => fill(c, s, '#3a8a8a', 0.4, 182),
    /*183 WarpedStemTop*/ (c, s) => { fill(c, s, '#4a9a9a', 0.3, 183); c.strokeStyle = 'rgba(20,70,70,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*184 CrimsonStem  */ (c, s) => fill(c, s, '#8a2020', 0.4, 184),
    /*185 CrimsonStemTop*/ (c, s) => { fill(c, s, '#9a3030', 0.3, 185); c.strokeStyle = 'rgba(120,10,10,0.6)'; c.beginPath(); c.arc(s/2, s/2, s*0.28, 0, Math.PI*2); c.stroke(); },
    /*186 ChorusPlant */ (c, s) => fill(c, s, '#7a4a8a', 0.4, 186),
    /*187 PackedIce   */ (c, s) => fill(c, s, '#a0d0e8', 0.2, 187),
    /*188 BlueIce     */ (c, s) => fill(c, s, '#4080d0', 0.15, 188),
    /*189 Mud         */ (c, s) => fill(c, s, '#4a3a2a', 0.5, 189),
    /*190 Sculk       */ (c, s) => { fill(c, s, '#1a3a3a', 0.3, 190); c.fillStyle = '#4080c0'; for(const[px,py]of[[3,5],[8,3],[6,10],[12,7],[2,12],[9,11],[5,2]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.03,0,Math.PI*2);c.fill();} },
    /*191 MossBlock   */ (c, s) => fill(c, s, '#4a8a40', 0.4, 191),
    /*192 DripstoneBlock*/(c, s) => fill(c, s, '#8a7a6a', 0.4, 192),
    /*193 AzaleaLeaves*/ (c, s) => { fill(c, s, '#50a050', 0.5, 193); c.fillStyle = '#f0a0b0'; for(const[px,py]of[[4,4],[10,3],[7,9],[12,11],[3,13]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.04,0,Math.PI*2);c.fill();} },
    /*194 FloweringAzaleaLeaves*/ (c, s) => { fill(c, s, '#60b060', 0.5, 194); c.fillStyle = '#f0a0b0'; for(const[px,py]of[[3,3],[8,2],[5,7],[11,5],[7,10],[2,12],[13,9]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.04,0,Math.PI*2);c.fill();} },
    /*195 FloweringAzaleaLeaves*/ (c, s) => { fill(c, s, '#60b060', 0.5, 195); c.fillStyle = '#f0a0b0'; for(const[px,py]of[[4,3],[9,2],[6,8],[12,6],[8,11],[3,13],[14,9]]){c.beginPath();c.arc((px/16)*s,(py/16)*s,s*0.04,0,Math.PI*2);c.fill();} },
    /*196 Door          */ (c, s) => { fill(c, s, '#8b6040', 0.3, 196); c.fillStyle = '#a07050'; c.fillRect(s*0.05, s*0.05, s*0.9, s*0.9); c.strokeStyle = '#5a3a20'; c.lineWidth = Math.max(2, s/10); c.strokeRect(s*0.08, s*0.08, s*0.84, s*0.84); c.fillStyle = '#5a3a20'; c.fillRect(s*0.15, s*0.1, s*0.7, s*0.03); c.fillRect(s*0.15, s*0.87, s*0.7, s*0.03); c.fillRect(s*0.15, s*0.3, s*0.7, s*0.02); c.fillRect(s*0.15, s*0.68, s*0.7, s*0.02); c.fillStyle = '#c8a870'; c.beginPath(); c.arc(s*0.75, s*0.52, s*0.06, 0, Math.PI*2); c.fill(); c.strokeStyle = '#5a3a20'; c.lineWidth = Math.max(1, s/16); c.beginPath(); c.arc(s*0.75, s*0.52, s*0.06, 0, Math.PI*2); c.stroke(); },
    /*197 WaterBucket   */ (c, s) => { transparent(c, s); c.strokeStyle = '#aaa'; c.lineWidth = Math.max(2,s/8); c.beginPath(); c.moveTo(s*0.25,s*0.3); c.lineTo(s*0.2,s*0.8); c.lineTo(s*0.8,s*0.8); c.lineTo(s*0.75,s*0.3); c.stroke(); c.fillStyle = '#3388dd'; c.beginPath(); c.moveTo(s*0.22,s*0.42); c.lineTo(s*0.21,s*0.78); c.lineTo(s*0.79,s*0.78); c.lineTo(s*0.78,s*0.42); c.closePath(); c.fill(); },
    /*198 DoorOpen      */ (c, s) => { transparent(c, s); c.fillStyle = '#7a5535'; c.fillRect(s*0.05, s*0.05, s*0.2, s*0.9); c.strokeStyle = '#5a3a20'; c.lineWidth = Math.max(2, s/10); c.strokeRect(s*0.05, s*0.05, s*0.2, s*0.9); },
];
export function buildAtlasTexture(layout, tileSize = 16) {
    const canvas = document.createElement('canvas');
    canvas.width = layout.cols * tileSize;
    canvas.height = layout.rows * tileSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas context unavailable');
    for (let tile = 0; tile < TILE_PAINTERS.length; tile++) {
        const col = tile % layout.cols;
        const row = Math.floor(tile / layout.cols);
        ctx.save();
        ctx.translate(col * tileSize, row * tileSize);
        TILE_PAINTERS[tile](ctx, tileSize);
        ctx.restore();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}
