/**
 * Main menu screen with Play, Settings, and Character customization.
 * Shows before the game starts; the player clicks Play to begin.
 */
export class MainMenu {
    overlay;
    onStart;
    onSettings;
    onCharacter;
    constructor(onStart) {
        this.onStart = onStart;
        this.overlay = document.createElement('div');
        Object.assign(this.overlay.style, {
            position: 'fixed',
            inset: '0',
            background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            zIndex: '100',
            fontFamily: 'monospace',
        });
        // Title
        const title = document.createElement('div');
        title.textContent = 'RAAYANCRAFT';
        Object.assign(title.style, {
            color: '#fff',
            font: 'bold 64px monospace',
            textShadow: '4px 4px 0 #333, 6px 6px 0 #000',
            letterSpacing: '8px',
            marginBottom: '20px',
        });
        this.overlay.appendChild(title);
        // Subtitle
        const sub = document.createElement('div');
        sub.textContent = 'A Minecraft-inspired RaayanCraft game';
        Object.assign(sub.style, {
            color: '#88aacc',
            font: '16px monospace',
            marginBottom: '40px',
        });
        this.overlay.appendChild(sub);
        // Character preview (simple pixel art representation)
        const charPreview = this.createCharacterPreview();
        this.overlay.appendChild(charPreview);
        // Play button
        const playBtn = this.makeButton('Play Game', '#4a7c59');
        playBtn.addEventListener('click', () => {
            this.hide();
            this.onStart();
        });
        this.overlay.appendChild(playBtn);
        // Settings button
        const settingsBtn = this.makeButton('Settings', '#5a5a8a');
        settingsBtn.addEventListener('click', () => this.showSettings());
        this.overlay.appendChild(settingsBtn);
        // Character button
        const charBtn = this.makeButton('Character', '#8a5a5a');
        charBtn.addEventListener('click', () => this.showCharacter());
        this.overlay.appendChild(charBtn);
        // Controls hint
        const hint = document.createElement('div');
        hint.textContent = 'WASD: Move | Mouse: Look | Space: Jump | E: Craft | K: Save';
        Object.assign(hint.style, {
            color: '#667788',
            font: '12px monospace',
            marginTop: '40px',
        });
        this.overlay.appendChild(hint);
        document.body.appendChild(this.overlay);
        // Settings panel (hidden)
        this.settingsPanel = this.createSettingsPanel();
        // Character panel (hidden)
        this.characterPanel = this.createCharacterPanel();
    }
    makeButton(text, color) {
        const btn = document.createElement('button');
        btn.textContent = text;
        Object.assign(btn.style, {
            font: 'bold 22px monospace',
            padding: '14px 40px',
            cursor: 'pointer',
            background: color,
            color: '#fff',
            border: '3px solid #222',
            borderRadius: '4px',
            minWidth: '220px',
            textAlign: 'center',
            transition: 'transform 0.1s',
        });
        btn.addEventListener('mouseenter', () => { btn.style.transform = 'scale(1.05)'; });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'scale(1)'; });
        return btn;
    }
    createCharacterPreview() {
        const container = document.createElement('div');
        Object.assign(container.style, {
            width: '80px',
            height: '120px',
            background: '#2a2a4a',
            border: '3px solid #444',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '10px',
            imageRendering: 'pixelated',
        });
        // Simple pixel character
        const head = document.createElement('div');
        Object.assign(head.style, {
            width: '24px',
            height: '24px',
            background: '#d4a574',
            border: '2px solid #333',
            borderRadius: '2px',
            marginBottom: '2px',
        });
        const body = document.createElement('div');
        Object.assign(body.style, {
            width: '28px',
            height: '28px',
            background: '#4488cc',
            border: '2px solid #333',
            borderRadius: '2px',
            marginBottom: '2px',
        });
        const legs = document.createElement('div');
        Object.assign(legs.style, {
            display: 'flex',
            gap: '2px',
        });
        const legL = document.createElement('div');
        Object.assign(legL.style, { width: '12px', height: '20px', background: '#335577', border: '2px solid #333', borderRadius: '2px' });
        const legR = document.createElement('div');
        Object.assign(legR.style, { width: '12px', height: '20px', background: '#335577', border: '2px solid #333', borderRadius: '2px' });
        legs.appendChild(legL);
        legs.appendChild(legR);
        container.appendChild(head);
        container.appendChild(body);
        container.appendChild(legs);
        return container;
    }
    createSettingsPanel() {
        const panel = document.createElement('div');
        Object.assign(panel.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(0,0,0,0.85)',
            display: 'none',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            zIndex: '110',
            fontFamily: 'monospace',
        });
        const title = document.createElement('div');
        title.textContent = 'Settings';
        Object.assign(title.style, { color: '#fff', font: 'bold 36px monospace', marginBottom: '20px' });
        panel.appendChild(title);
        // Render distance
        const rd = this.makeSlider('Render Distance', 4, 12, 6, (v) => `Chunks: ${v}`);
        panel.appendChild(rd.row);
        // FOV
        const fov = this.makeSlider('FOV', 50, 110, 75, (v) => `${v}°`);
        panel.appendChild(fov.row);
        // Mouse sensitivity
        const sens = this.makeSlider('Mouse Sensitivity', 1, 10, 5, (v) => `${v}`);
        panel.appendChild(sens.row);
        // Music volume
        const music = this.makeSlider('Music Volume', 0, 100, 70, (v) => `${v}%`);
        panel.appendChild(music.row);
        // Sound effects
        const sfx = this.makeSlider('Sound Effects', 0, 100, 80, (v) => `${v}%`);
        panel.appendChild(sfx.row);
        // Back button
        const back = document.createElement('button');
        back.textContent = 'Back';
        Object.assign(back.style, {
            font: 'bold 18px monospace',
            padding: '10px 30px',
            cursor: 'pointer',
            background: '#555',
            color: '#fff',
            border: '2px solid #333',
            borderRadius: '4px',
            marginTop: '20px',
        });
        back.addEventListener('click', () => { panel.style.display = 'none'; });
        panel.appendChild(back);
        document.body.appendChild(panel);
        return panel;
    }
    createCharacterPanel() {
        const panel = document.createElement('div');
        Object.assign(panel.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(0,0,0,0.85)',
            display: 'none',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            zIndex: '110',
            fontFamily: 'monospace',
        });
        const title = document.createElement('div');
        title.textContent = 'Character';
        Object.assign(title.style, { color: '#fff', font: 'bold 36px monospace', marginBottom: '20px' });
        panel.appendChild(title);
        // Skin color selector
        const skinLabel = document.createElement('div');
        skinLabel.textContent = 'Skin Color';
        Object.assign(skinLabel.style, { color: '#aaa', font: '16px monospace' });
        panel.appendChild(skinLabel);
        const skinRow = document.createElement('div');
        Object.assign(skinRow.style, { display: 'flex', gap: '8px' });
        const skinColors = ['#d4a574', '#c68642', '#8d5524', '#f1c27d', '#ffdbac'];
        let selectedSkin = skinColors[0];
        for (const c of skinColors) {
            const swatch = document.createElement('div');
            Object.assign(swatch.style, {
                width: '36px',
                height: '36px',
                background: c,
                border: '3px solid #555',
                borderRadius: '4px',
                cursor: 'pointer',
            });
            swatch.addEventListener('click', () => {
                selectedSkin = c;
                skinRow.querySelectorAll('div').forEach(s => { s.style.borderColor = '#555'; });
                swatch.style.borderColor = '#fff';
            });
            if (c === selectedSkin) swatch.style.borderColor = '#fff';
            skinRow.appendChild(swatch);
        }
        panel.appendChild(skinRow);
        // Shirt color selector
        const shirtLabel = document.createElement('div');
        shirtLabel.textContent = 'Shirt Color';
        Object.assign(shirtLabel.style, { color: '#aaa', font: '16px monospace' });
        panel.appendChild(shirtLabel);
        const shirtRow = document.createElement('div');
        Object.assign(shirtRow.style, { display: 'flex', gap: '8px' });
        const shirtColors = ['#4488cc', '#cc4444', '#44cc44', '#cccc44', '#cc44cc', '#ffffff'];
        let selectedShirt = shirtColors[0];
        for (const c of shirtColors) {
            const swatch = document.createElement('div');
            Object.assign(swatch.style, {
                width: '36px',
                height: '36px',
                background: c,
                border: '3px solid #555',
                borderRadius: '4px',
                cursor: 'pointer',
            });
            swatch.addEventListener('click', () => {
                selectedShirt = c;
                shirtRow.querySelectorAll('div').forEach(s => { s.style.borderColor = '#555'; });
                swatch.style.borderColor = '#fff';
            });
            if (c === selectedShirt) swatch.style.borderColor = '#fff';
            shirtRow.appendChild(swatch);
        }
        panel.appendChild(shirtRow);
        // Pants color selector
        const pantsLabel = document.createElement('div');
        pantsLabel.textContent = 'Pants Color';
        Object.assign(pantsLabel.style, { color: '#aaa', font: '16px monospace' });
        panel.appendChild(pantsLabel);
        const pantsRow = document.createElement('div');
        Object.assign(pantsRow.style, { display: 'flex', gap: '8px' });
        const pantsColors = ['#335577', '#333333', '#553333', '#335533', '#555555'];
        let selectedPants = pantsColors[0];
        for (const c of pantsColors) {
            const swatch = document.createElement('div');
            Object.assign(swatch.style, {
                width: '36px',
                height: '36px',
                background: c,
                border: '3px solid #555',
                borderRadius: '4px',
                cursor: 'pointer',
            });
            swatch.addEventListener('click', () => {
                selectedPants = c;
                pantsRow.querySelectorAll('div').forEach(s => { s.style.borderColor = '#555'; });
                swatch.style.borderColor = '#fff';
            });
            if (c === selectedPants) swatch.style.borderColor = '#fff';
            pantsRow.appendChild(swatch);
        }
        panel.appendChild(pantsRow);
        // Character name
        const nameLabel = document.createElement('div');
        nameLabel.textContent = 'Character Name';
        Object.assign(nameLabel.style, { color: '#aaa', font: '16px monospace', marginTop: '10px' });
        panel.appendChild(nameLabel);
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.value = 'Steve';
        nameInput.maxLength = 16;
        Object.assign(nameInput.style, {
            font: 'bold 18px monospace',
            padding: '8px 16px',
            background: '#2a2a4a',
            color: '#fff',
            border: '2px solid #555',
            borderRadius: '4px',
            textAlign: 'center',
            width: '200px',
        });
        panel.appendChild(nameInput);
        // Back button
        const back = document.createElement('button');
        back.textContent = 'Back';
        Object.assign(back.style, {
            font: 'bold 18px monospace',
            padding: '10px 30px',
            cursor: 'pointer',
            background: '#555',
            color: '#fff',
            border: '2px solid #333',
            borderRadius: '4px',
            marginTop: '20px',
        });
        back.addEventListener('click', () => { panel.style.display = 'none'; });
        panel.appendChild(back);
        document.body.appendChild(panel);
        return panel;
    }
    makeSlider(label, min, max, value, format) {
        const row = document.createElement('div');
        Object.assign(row.style, {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            width: '300px',
        });
        const lbl = document.createElement('div');
        lbl.textContent = label;
        Object.assign(lbl.style, { color: '#ccc', font: '14px monospace', width: '140px' });
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = String(min);
        slider.max = String(max);
        slider.value = String(value);
        Object.assign(slider.style, { flex: '1', cursor: 'pointer' });
        const val = document.createElement('div');
        val.textContent = format(value);
        Object.assign(val.style, { color: '#fff', font: '14px monospace', width: '60px', textAlign: 'right' });
        slider.addEventListener('input', () => { val.textContent = format(Number(slider.value)); });
        row.appendChild(lbl);
        row.appendChild(slider);
        row.appendChild(val);
        return { row, get value() { return Number(slider.value); } };
    }
    show() {
        this.overlay.style.display = 'flex';
    }
    hide() {
        this.overlay.style.display = 'none';
    }
    showSettings() {
        this.settingsPanel.style.display = 'flex';
    }
    showCharacter() {
        this.characterPanel.style.display = 'flex';
    }
}
