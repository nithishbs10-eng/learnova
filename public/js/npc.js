/**
 * Learnova NPC Activity & Narrative Engine
 */

window.NPC = {
    characters: {
        guardian: { name: 'Master Algorithm', icon: '👴', class: 'guardian', intro: 'An ancient spirit guarding the secrets of the code.' },
        sparky: { name: 'Sparky', icon: '🤖', class: 'sparky', intro: 'A high-speed bot from Cyber City.' },
        nina: { name: 'Nina', icon: '👩‍💻', class: 'nina', intro: 'A senior lead engineer who knows all the shortcuts.' },
        "Isaac Newton": { name: 'Isaac Newton', icon: '🔭', class: 'newton', intro: 'Master of Gravitation and Logic.' },
        "Albert Einstein": { name: 'Albert Einstein', icon: '⚛️', class: 'einstein', intro: 'The father of Relativity.' },
        "Alan Turing": { name: 'Alan Turing', icon: '💻', class: 'turing', intro: 'The pioneer of modern Computing.' }
    },

    currentNPC: null,

    init(containerId, levelData) {
        this.container = document.getElementById(containerId);
        
        const figure = levelData.historicalFigure || 'guardian';
        this.currentNPC = this.characters[figure] || this.characters.guardian;
        
        this.renderBase();
        const intro = this.getNarrative(levelData.lang, levelData.levelNumber, levelData);
        setTimeout(() => this.speak(intro), 500);
    },

    renderBase() {
        if (!this.container) return;
        this.container.innerHTML = `
            <div class="npc-dialogue-container" id="npcMain">
                <div class="npc-avatar-wrap ${this.currentNPC.class}" id="npcAvatar">
                    ${this.currentNPC.icon}
                </div>
                <div class="npc-content">
                    <div class="npc-name">
                        <span style="color:var(--neon-blue)">◈</span> ${this.currentNPC.name}
                    </div>
                    <div class="npc-dialogue" id="npcText">...</div>
                    <div class="npc-hint-bubble" id="npcHint"></div>
                </div>
            </div>
        `;
    },

    setBossMode(active) {
        const avatar = document.getElementById('npcAvatar');
        const main = document.getElementById('npcMain');
        if (!avatar || !main) return;

        if (active) {
            avatar.classList.add('npc-boss-glow');
            main.classList.add('boss-narrative');
            this.speak("ALERT: Temporal vortex detected. Prove your logic or the era will be lost!", 'warning');
        } else {
            avatar.classList.remove('npc-boss-glow');
            main.classList.remove('boss-narrative');
        }
    },

    /**
     * Makes the NPC speak a message
     * @param {string} message 
     * @param {string} emotion - happy, thinking, warning
     */
    speak(message, emotion = 'thinking') {
        const textEl = document.getElementById('npcText');
        const avatar = document.getElementById('npcAvatar');
        const main = document.getElementById('npcMain');

        if (!textEl) return;

        // Reset animation
        textEl.style.opacity = '0';
        main.setAttribute('data-npc-emotion', emotion);
        avatar.classList.add('talking');

        let i = 0;
        textEl.innerHTML = '';
        textEl.style.opacity = '1';

        const typeWriter = () => {
            if (i < message.length) {
                textEl.innerHTML += message.charAt(i);
                i++;
                setTimeout(typeWriter, 20);
            } else {
                avatar.classList.remove('talking');
            }
        };

        typeWriter();
    },

    /**
     * Shows a contextual hint
     * @param {string} hint 
     */
    showHint(hint) {
        const hintEl = document.getElementById('npcHint');
        if (!hintEl) return;
        
        hintEl.innerHTML = `<strong>💡 HINT:</strong> ${hint}`;
        hintEl.style.display = 'block';
        this.speak("Wait! Don't let this puzzle best you. Look closer...", 'thinking');
    },

    getNarrative(lang, level, levelData = {}) {
        const era = levelData.era || "The Ancient Domain";
        const figure = levelData.historicalFigure || "The Guardian";

        if (level === 1) {
            return `Greetings traveler. You have arrived in **${era}**. I am ${figure}. Before we fix the timeline, we must master the basics of ${levelData.title || lang}.`;
        }
        
        const contexts = {
            2: `The timeline in **${era}** is drifting. We must store our findings in the vessels of memory.`,
            3: `Beware the recursive loops of time! We must find the exit condition to escape.`,
            4: `We are building a legacy here. Modular designs will survive the tests of time.`
        };

        return contexts[level] || `We are deep within **${era}**, correcting the fragments of ${lang.toUpperCase()}. The timeline depends on your accuracy!`;
    }
};
