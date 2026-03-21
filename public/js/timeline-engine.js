/**
 * Knowledge Time Travel: Timeline Engine
 * Handles stability, alternate timelines, and glitch effects.
 */

const Timeline = {
    stability: 100,
    currentEra: null,
    isGlitching: false,

    init(levelData) {
        this.stability = 100;
        this.currentEra = levelData.era || "The Unknown Age";
        this.renderUI();
        this.createOverlay();
    },

    createOverlay() {
        if (!document.getElementById('timelineOverlay')) {
            const overlay = document.createElement('div');
            overlay.id = 'timelineOverlay';
            overlay.className = 'alternate-timeline-overlay';
            document.body.appendChild(overlay);
        }
    },

    renderUI() {
        const container = document.getElementById('timelineContainer');
        if (!container) return;

        container.innerHTML = `
            <div class="timeline-header">
                <div class="timeline-era-info">
                    <span class="era-badge">${this.currentEra}</span>
                    <span class="era-status">Timeline Stable</span>
                </div>
                <div class="stability-container">
                    <div class="stability-label">
                        <span>Timeline Stability</span>
                        <span id="stabilityPercent">${this.stability}%</span>
                    </div>
                    <div class="stability-bar">
                        <div id="stabilityFill" class="stability-fill" style="width: ${this.stability}%"></div>
                    </div>
                </div>
            </div>
        `;
    },

    updateStability(delta) {
        this.stability = Math.max(0, Math.min(100, this.stability + delta));
        
        const fill = document.getElementById('stabilityFill');
        const percent = document.getElementById('stabilityPercent');
        const status = document.querySelector('.era-status');
        const overlay = document.getElementById('timelineOverlay');

        if (fill) {
            fill.style.width = `${this.stability}%`;
            if (this.stability < 50) {
                fill.classList.add('unstable');
                if (status) status.innerText = "Timeline Fractured!";
                if (overlay) overlay.classList.add('active');
            } else {
                fill.classList.remove('unstable');
                if (status) status.innerText = "Timeline Stable";
                if (overlay) overlay.classList.remove('active');
            }
        }

        if (percent) percent.innerText = `${this.stability}%`;

        if (delta < 0) {
            this.triggerGlitch();
        }
    },

    triggerGlitch() {
        if (this.isGlitching) return;
        this.isGlitching = true;

        const mainContainer = document.querySelector('.container');
        if (mainContainer) {
            mainContainer.classList.add('glitch-active');
            setTimeout(() => {
                mainContainer.classList.remove('glitch-active');
                this.isGlitching = false;
            }, 300);
        }

        // Add random fracture effects if stability is low
        if (this.stability < 30) {
            this.forceAlternateTimeline();
        }
    },

    forceAlternateTimeline() {
        // Dramatic narrative shift hint from NPC
        if (window.NPC) {
            window.NPC.speak("The timeline is collapsing! Fix the next problem or we'll be lost in an alternate reality!", "scared");
        }
    }
};

window.Timeline = Timeline;
