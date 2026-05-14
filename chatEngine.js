class ChatEngine {
    constructor(campusData, navEngine, onRouteCalculated) {
        this.data = campusData;
        this.navEngine = navEngine;
        this.onRouteCalculated = onRouteCalculated;
        this.currentLocation = "entrance"; // Default starting location
    }

    setCurrentLocation(nodeId) {
        this.currentLocation = nodeId;
    }

    extractLocations(input) {
        input = input.toLowerCase();
        let matches = [];

        const checkAndAddMatch = (nodeId, keyword) => {
            let index = input.indexOf(keyword);
            while (index !== -1) {
                matches.push({ nodeId, keyword, index });
                index = input.indexOf(keyword, index + 1);
            }
        };

        for (const [nodeId, keywords] of Object.entries(this.data.intents)) {
            for (const keyword of keywords) {
                checkAndAddMatch(nodeId, keyword);
            }
        }
        
        for (const [nodeId, node] of Object.entries(this.data.nodes)) {
            checkAndAddMatch(nodeId, node.name.toLowerCase());
        }

        if (matches.length === 0) return { source: null, destination: null };

        // Sort by index to see order of appearance
        matches.sort((a, b) => a.index - b.index);

        // Remove duplicate nodeIds
        let uniqueMatches = [];
        let seen = new Set();
        for (const match of matches) {
            if (!seen.has(match.nodeId)) {
                seen.add(match.nodeId);
                uniqueMatches.push(match);
            }
        }

        let source = null;
        let destination = null;

        if (uniqueMatches.length >= 2) {
            // Heuristic: Check prefixes
            for (const match of uniqueMatches) {
                const prefixStr = input.substring(Math.max(0, match.index - 10), match.index);
                if (prefixStr.match(/\b(from|in|at)\s*$/)) {
                    source = match.nodeId;
                } else if (prefixStr.match(/\b(to|visit|find)\s*$/)) {
                    destination = match.nodeId;
                }
            }
            
            // Fallback to order if heuristics didn't explicitly set both differently
            if (!source || !destination || source === destination) {
                source = uniqueMatches[0].nodeId;
                destination = uniqueMatches[uniqueMatches.length - 1].nodeId;
            }
        } else {
            // Only 1 match -> Destination
            destination = uniqueMatches[0].nodeId;
        }

        return { source, destination };
    }

    processInput(input) {
        const { source, destination } = this.extractLocations(input);
        
        if (source) {
            this.currentLocation = source; // Use explicitly mentioned source
        } else if (!this.currentLocation) {
            this.currentLocation = "entrance"; // Default to entrance only if nothing is set
        }
        
        if (!destination) {
            return `<span class="chat-greeting">🚀 Hmm... I didn't catch that destination.</span>
            Please specify a known JIET facility, like 'CSE Lab', 'Admission Cell', or 'Canteen'.`;
        }

        if (destination === this.currentLocation) {
            return `<span class="chat-greeting">🚀 You are already at the ${this.data.nodes[destination].name}!</span>
            No trajectory plotting required.`;
        }

        const routeData = this.navEngine.findShortestPath(this.currentLocation, destination);
        
        if (!routeData) {
            return `<span class="chat-greeting">🚀 Navigation Error.</span>
            Unable to plot a trajectory to that sector at this time.`;
        }

        // Trigger map update
        if (this.onRouteCalculated) {
            this.onRouteCalculated(routeData.path);
        }

        const destNode = this.data.nodes[destination];
        const currNode = this.data.nodes[this.currentLocation];
        const proTip = this.data.proTips[destination] || "Always wear your ID card on campus!";

        // Format response
        const responseHTML = `
            <span class="chat-greeting">🚀 Trajectory Plotting... Docking sequence initiated for ${destNode.name}!</span>
            <span class="chat-location">📍 Route Origin: ${currNode.name}</span>
            <span class="chat-route">🛤️ <strong>Primary Route:</strong> Follow the illuminated path on your map. Distance: ~${routeData.distance} meters | Est. Time: ${routeData.time} minutes</span>
            <span class="chat-tip">💡 <strong>Pro Tip:</strong> ${proTip}</span>
            <span class="chat-action">🎯 Destination locked. Follow the visual guide.</span>
        `;

        return responseHTML;
    }

    generateGreeting() {
        return `🚀 Welcome to JIET's cosmic academic universe! I am NOVA, your Navigation Orbital Venture Assistant. Where would you like to explore today?`;
    }
}

window.ChatEngine = ChatEngine;
