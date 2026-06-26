/**
 * Time-of-day indicator showing a sun/moon icon and the current time.
 */
export class TimeIndicator {
    container;
    iconEl;
    textEl;
    constructor() {
        this.container = document.createElement('div');
        Object.assign(this.container.style, {
            position: 'fixed',
            top: '12px',
            right: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            background: 'rgba(0,0,0,0.5)',
            borderRadius: '6px',
            zIndex: '20',
            fontFamily: 'monospace',
        });
        this.iconEl = document.createElement('div');
        this.iconEl.textContent = '☀️';
        Object.assign(this.iconEl.style, { fontSize: '18px' });
        this.textEl = document.createElement('div');
        this.textEl.textContent = 'Day';
        Object.assign(this.textEl.style, {
            color: '#fff',
            font: 'bold 14px monospace',
            textShadow: '1px 1px 0 #000',
        });
        this.container.appendChild(this.iconEl);
        this.container.appendChild(this.textEl);
        document.body.appendChild(this.container);
    }
    update(dayTime, isNight) {
        // Convert 0..1 to hours (0-24)
        const hours = Math.floor(dayTime * 24);
        const minutes = Math.floor((dayTime * 24 - hours) * 60);
        const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
        if (isNight) {
            this.iconEl.textContent = '🌙';
            this.textEl.textContent = `Night ${timeStr}`;
            this.textEl.style.color = '#aaccff';
        }
        else if (dayTime > 0.65) {
            this.iconEl.textContent = '🌅';
            this.textEl.textContent = `Sunset ${timeStr}`;
            this.textEl.style.color = '#ffaa44';
        }
        else if (dayTime < 0.2) {
            this.iconEl.textContent = '🌅';
            this.textEl.textContent = `Sunrise ${timeStr}`;
            this.textEl.style.color = '#ffaa44';
        }
        else {
            this.iconEl.textContent = '☀️';
            this.textEl.textContent = `Day ${timeStr}`;
            this.textEl.style.color = '#ffffff';
        }
    }
}
