document.addEventListener('DOMContentLoaded', () => {
    // Initialize Core Components
    // Handle edge click for "In-Between Locations" feature
    const handleEdgeClick = (edge, nodeA, nodeB) => {
        const stuckId = "temp_stuck";
        
        // Remove old virtual node/edges if they exist
        if (window.campusData.nodes[stuckId]) {
            window.campusData.edges = window.campusData.edges.filter(e => e.from !== stuckId && e.to !== stuckId);
        }
        
        // Create virtual node
        window.campusData.nodes[stuckId] = {
            id: stuckId,
            name: `Between ${nodeA.name} and ${nodeB.name}`,
            x: (nodeA.x + nodeB.x) / 2,
            y: (nodeA.y + nodeB.y) / 2,
            type: "virtual",
            orbit: nodeA.orbit // inherit orbit for color
        };
        
        // Add edges from virtual node to A and B
        window.campusData.edges.push({ from: stuckId, to: nodeA.id, distance: edge.distance / 2 });
        window.campusData.edges.push({ from: stuckId, to: nodeB.id, distance: edge.distance / 2 });
        
        // Rebuild adjacency list
        navEngine.rebuildAdjacencyList();
        
        // Update UI Dropdown
        const sourceSelect = document.getElementById('source-select');
        let stuckOption = sourceSelect.querySelector(`option[value="${stuckId}"]`);
        if (!stuckOption) {
            stuckOption = document.createElement('option');
            stuckOption.value = stuckId;
            // Insert after the first option (Main Entrance)
            sourceSelect.insertBefore(stuckOption, sourceSelect.children[1]);
        }
        stuckOption.textContent = `📍 Stuck: Between ${nodeA.name} & ${nodeB.name}`;
        sourceSelect.value = stuckId;
        
        // Let chat engine know
        chatEngine.setCurrentLocation(stuckId);
        
        // Redraw map to show virtual node
        mapController.drawNodes();
        
        // If destination is selected, auto route
        const destSelect = document.getElementById('dest-select');
        const destId = destSelect.value;
        if (destId && destId !== stuckId) {
            // Provide context via chat visually without natural language processing
            const routeData = navEngine.findShortestPath(stuckId, destId);
            const destNode = window.campusData.nodes[destId];
            if (routeData) {
                const responseHTML = `
                    <span class="chat-greeting">🚀 Location Updated! Detected you are halfway between ${nodeA.name} and ${nodeB.name}.</span>
                    <span class="chat-location">📍 Recalculating trajectory to ${destNode.name}...</span>
                    <span class="chat-route">🛤️ <strong>Updated Route:</strong> Follow the newly illuminated path. Distance: ~${Math.round(routeData.distance)} meters | Est. Time: ${routeData.time} minutes</span>
                    <span class="chat-action">🎯 Destination locked. Follow the visual guide.</span>
                `;
                appendMessage(responseHTML, false);
                mapController.highlightPath(routeData.path);
            }
        } else {
            appendMessage(`<span class="chat-greeting">🚀 Location updated!</span> You are currently between ${nodeA.name} and ${nodeB.name}. Where would you like to go?`, false);
            // Clear current path highlight
            mapController.highlightPath([]);
        }
    };

    const navEngine = new window.NavigationEngine(window.campusData);
    const mapController = new window.MapController('campus-map', window.campusData, handleEdgeClick);
    
    const chatEngine = new window.ChatEngine(window.campusData, navEngine, (path) => {
        mapController.highlightPath(path);
    });

    // DOM Elements
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    
    // UI Route Controls
    const sourceSelect = document.getElementById('source-select');
    const destSelect = document.getElementById('dest-select');
    const uiNavBtn = document.getElementById('ui-navigate-btn');

    // Populate dropdowns with sorted node names
    const nodesArray = Object.values(window.campusData.nodes).sort((a, b) => a.name.localeCompare(b.name));
    
    nodesArray.forEach(node => {
        if (node.id !== 'entrance') {
            const optSource = document.createElement('option');
            optSource.value = node.id;
            optSource.textContent = node.name;
            sourceSelect.appendChild(optSource);
        }
        
        const optDest = document.createElement('option');
        optDest.value = node.id;
        optDest.textContent = node.name;
        destSelect.appendChild(optDest);
    });

    // Helper: Add message to chat UI
    function appendMessage(content, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = content;
        
        msgDiv.appendChild(contentDiv);
        chatMessages.appendChild(msgDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Handle Chat Submit
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userInput = chatInput.value.trim();
        
        if (!userInput) return;

        // Display user message
        appendMessage(userInput, true);
        chatInput.value = '';

        // Process and display AI response
        setTimeout(() => {
            const aiResponseHTML = chatEngine.processInput(userInput);
            appendMessage(aiResponseHTML, false);
            
            // Sync UI dropdowns to the detected locations (optional but nice)
            if (chatEngine.currentLocation) {
                sourceSelect.value = chatEngine.currentLocation;
            }
        }, 600);
    });

    // Handle UI Navigation Button
    uiNavBtn.addEventListener('click', () => {
        const sourceId = sourceSelect.value;
        const destId = destSelect.value;
        
        if (!destId) {
            appendMessage(`<span class="chat-greeting">🚀 Please select a destination from the dropdown.</span>`, false);
            return;
        }

        const sourceName = window.campusData.nodes[sourceId].name;
        const destName = window.campusData.nodes[destId].name;
        
        // Feed the explicit selection directly into the chat engine via a simulated natural language query
        chatInput.value = `From ${sourceName} to ${destName}`;
        chatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });
});
