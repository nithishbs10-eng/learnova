/**
 * Learnova Skill DNA Viewer
 * Renders a dynamic, growing SVG double helix based on user progress.
 */

window.DNAViewer = {
    /**
     * Renders the DNA strand into the specified container
     * @param {string} containerId - ID of the container element
     * @param {Object} user - User object containing progress data
     */
    init(containerId, user) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Clear container
        container.innerHTML = `
            <div class="dna-label label-logic">Logic</div>
            <div class="label-math dna-label">Math</div>
            <div class="label-creative dna-label">Creativity</div>
            <div class="dna-overlay"></div>
            <svg class="dna-svg" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid meet">
                <g class="dna-svg-content" id="dnaContent"></g>
            </svg>
        `;

        this.render(user);
    },

    /**
     * Calculates and renders the DNA elements
     * @param {Object} user - User object
     */
    render(user) {
        const group = document.getElementById('dnaContent');
        if (!group) return;

        const completed = user.completedLevels || [];
        const badges = user.badges || [];

        // Metrics mapping
        const logicCount = completed.filter(l => ['c', 'cpp'].includes(l.language)).length;
        const mathCount = completed.filter(l => l.language === 'python').length;
        const creativeFactor = (badges.length * 2) + (new Set(completed.map(l => l.language)).size * 5);

        // UI Configuration
        const width = 400;
        const height = 600;
        const centerX = width / 2;
        const verticalSpacing = 25;
        const amplitude = 60;
        const frequency = 0.05; // Tightness of the helix

        // Determine how many steps to show (max 20 for visual clarity)
        const totalPossibleSteps = 20;
        const activeSteps = Math.min(totalPossibleSteps, Math.max(5, Math.floor((logicCount + mathCount) / 2) + 5));

        let content = '';

        // Draw bridges first (so they are behind nodes)
        for (let i = 0; i < activeSteps; i++) {
            const y = i * verticalSpacing + 50;
            const x1 = centerX + Math.sin(i * frequency * 10) * amplitude;
            const x2 = centerX + Math.sin(i * frequency * 10 + Math.PI) * amplitude;

            // Creativity mutation: Bridges become glowing and thick if creativeFactor is high
            const isCreative = i < creativeFactor / 2;
            const bridgeColor = isCreative ? 'var(--neon-purple)' : 'var(--border)';
            const bridgeOpacity = isCreative ? '0.8' : '0.2';
            const bridgeWidth = isCreative ? '3' : '1';

            content += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" 
                          class="dna-bridge ${isCreative ? 'mutating' : ''}" 
                          stroke="${bridgeColor}" stroke-opacity="${bridgeOpacity}" 
                          stroke-width="${bridgeWidth}" />`;
        }

        // Draw Strands
        let strandLogicPath = '';
        let strandMathPath = '';

        for (let i = 0; i < activeSteps; i++) {
            const y = i * verticalSpacing + 50;
            const xLogic = centerX + Math.sin(i * frequency * 10) * amplitude;
            const xMath = centerX + Math.sin(i * frequency * 10 + Math.PI) * amplitude;

            if (i === 0) {
                strandLogicPath += `M ${xLogic} ${y}`;
                strandMathPath += `M ${xMath} ${y}`;
            } else {
                strandLogicPath += ` L ${xLogic} ${y}`;
                strandMathPath += ` L ${xMath} ${y}`;
            }

            // Nodes (Individual skills)
            const isLogicDone = i < Math.max(1, logicCount / 2);
            const isMathDone = i < Math.max(1, mathCount / 2);

            // Logic Node (Left)
            content += `<circle cx="${xLogic}" cy="${y}" 
                          class="dna-node node-logic ${isLogicDone ? 'mutating' : 'locked'}" 
                          fill="${isLogicDone ? 'var(--neon-blue)' : 'var(--surface-2)'}" 
                          r="${isLogicDone ? 5 : 3}" />`;

            // Math Node (Right)
            content += `<circle cx="${xMath}" cy="${y}" 
                          class="dna-node node-math ${isMathDone ? 'mutating' : 'locked'}" 
                          fill="${isMathDone ? 'var(--neon-green)' : 'var(--surface-2)'}" 
                          r="${isMathDone ? 5 : 3}" />`;
            
            // Random Creativity Mutation Nodes
            if (i % 4 === 0 && i < creativeFactor) {
                 const xMid = (xLogic + xMath) / 2;
                 content += `<circle cx="${xMid}" cy="${y}" 
                              class="dna-node node-creative mutating" 
                              fill="var(--neon-purple)" r="4" />`;
            }
        }

        content = `<path d="${strandLogicPath}" class="dna-strand logic" />
                   <path d="${strandMathPath}" class="dna-strand math" />` + content;

        group.innerHTML = content;
    }
};
