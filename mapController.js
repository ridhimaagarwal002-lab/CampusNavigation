class MapController {
    constructor(containerId, campusData, onEdgeClick) {
        this.container = document.getElementById(containerId);
        this.data = campusData;
        this.onEdgeClick = onEdgeClick;
        this.svgNS = "http://www.w3.org/2000/svg";
        this.svg = null;
        this.viewBox = { x: -10, y: -10, w: 120, h: 120 }; // Start slightly zoomed out
        this.isDragging = false;
        this.dragStart = { x: 0, y: 0 };
        this.currentScale = 1.2;
        this.highlightedNodes = new Set();
        this.init();
    }

    init() {
        this.svg = document.createElementNS(this.svgNS, "svg");
        this.svg.setAttribute("width", "100%");
        this.svg.setAttribute("height", "100%");
        this.svg.setAttribute("viewBox", `${this.viewBox.x} ${this.viewBox.y} ${this.viewBox.w} ${this.viewBox.h}`);
        this.svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        
        // Disable default browser drag behavior
        this.svg.style.userSelect = "none";
        this.svg.style.cursor = "grab";
        
        // Groups for layering
        this.edgesGroup = document.createElementNS(this.svgNS, "g");
        this.nodesGroup = document.createElementNS(this.svgNS, "g");
        this.pathGroup = document.createElementNS(this.svgNS, "g");
        
        this.svg.appendChild(this.edgesGroup);
        this.svg.appendChild(this.pathGroup);
        this.svg.appendChild(this.nodesGroup);
        
        this.container.appendChild(this.svg);
        
        this.drawEdges();
        this.drawNodes();

        // Bind methods once so we can remove them later
        this.boundHandleZoom = this.handleZoom.bind(this);
        this.boundHandleDragStart = this.handleDragStart.bind(this);
        this.boundHandleDrag = this.handleDrag.bind(this);
        this.boundHandleDragEnd = this.handleDragEnd.bind(this);
        this.boundHandleKeyDown = this.handleKeyDown.bind(this);

        // Add Pan & Zoom Event Listeners to the CONTAINER (catches events on transparent areas)
        this.container.addEventListener('wheel', this.boundHandleZoom, { passive: false });
        this.container.addEventListener('mousedown', this.boundHandleDragStart);
        
        // Add Keyboard Navigation
        window.addEventListener('keydown', this.boundHandleKeyDown);
        
        this.updateView(); // Initial scale adjustment
    }

    handleZoom(e) {
        e.preventDefault();
        const zoomFactor = e.deltaY > 0 ? 1.15 : 0.85;
        
        const rect = this.container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // Mouse coordinate in SVG space
        const svgPointX = this.viewBox.x + (mouseX / rect.width) * this.viewBox.w;
        const svgPointY = this.viewBox.y + (mouseY / rect.height) * this.viewBox.h;
        
        const newW = this.viewBox.w * zoomFactor;
        const newH = this.viewBox.h * zoomFactor;
        
        // Clamp zoom level
        if (newW < 20 || newW > 150) return;
        
        this.viewBox.x = svgPointX - (mouseX / rect.width) * newW;
        this.viewBox.y = svgPointY - (mouseY / rect.height) * newH;
        this.viewBox.w = newW;
        this.viewBox.h = newH;
        
        this.currentScale = this.viewBox.w / 100;
        this.updateView();
    }

    handleDragStart(e) {
        e.preventDefault(); // Prevent native drag or text selection
        this.isDragging = true;
        this.dragStart = { x: e.clientX, y: e.clientY };
        this.container.style.cursor = "grabbing";
        
        // Listen on window so drag doesn't stop if mouse leaves container
        window.addEventListener('mousemove', this.boundHandleDrag);
        window.addEventListener('mouseup', this.boundHandleDragEnd);
    }

    handleDrag(e) {
        if (!this.isDragging) return;
        e.preventDefault();
        
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;
        this.dragStart = { x: e.clientX, y: e.clientY };
        
        const rect = this.container.getBoundingClientRect();
        const svgDx = (dx / rect.width) * this.viewBox.w;
        const svgDy = (dy / rect.height) * this.viewBox.h;
        
        this.viewBox.x -= svgDx;
        this.viewBox.y -= svgDy;
        
        this.svg.setAttribute("viewBox", `${this.viewBox.x} ${this.viewBox.y} ${this.viewBox.w} ${this.viewBox.h}`);
    }

    handleDragEnd() {
        this.isDragging = false;
        this.container.style.cursor = "crosshair";
        window.removeEventListener('mousemove', this.boundHandleDrag);
        window.removeEventListener('mouseup', this.boundHandleDragEnd);
    }

    handleKeyDown(e) {
        // Ignore if user is typing in the chat or another input
        if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
            return;
        }

        const panStep = 5 * this.currentScale; // Pan speed relative to zoom level
        let moved = false;

        switch(e.key) {
            case 'ArrowUp':
                this.viewBox.y -= panStep;
                moved = true;
                break;
            case 'ArrowDown':
                this.viewBox.y += panStep;
                moved = true;
                break;
            case 'ArrowLeft':
                this.viewBox.x -= panStep;
                moved = true;
                break;
            case 'ArrowRight':
                this.viewBox.x += panStep;
                moved = true;
                break;
        }

        if (moved) {
            e.preventDefault(); // Prevent page from scrolling
            this.svg.setAttribute("viewBox", `${this.viewBox.x} ${this.viewBox.y} ${this.viewBox.w} ${this.viewBox.h}`);
        }
    }

    updateView() {
        this.svg.setAttribute("viewBox", `${this.viewBox.x} ${this.viewBox.y} ${this.viewBox.w} ${this.viewBox.h}`);
        const scale = this.currentScale;
        
        // Dynamically scale visual elements so they don't become massive
        this.nodesGroup.querySelectorAll('.map-node').forEach(node => {
            const id = node.getAttribute('id').replace('node-', '');
            const dataNode = this.data.nodes[id];
            
            const text = node.querySelector('text');
            const innerCircle = node.querySelector('circle:nth-child(2)');
            const outerGlow = node.querySelector('circle:nth-child(1)');
            
            // Highlight scaling logic
            const isHighlighted = this.highlightedNodes.has(id);
            const rInner = isHighlighted ? 2.5 * scale : 1.5 * scale;
            
            if (innerCircle) innerCircle.setAttribute("r", rInner);
            if (outerGlow) outerGlow.setAttribute("r", 3 * scale);
            
            if (dataNode.type === "virtual") {
                const pulseRing = node.querySelector('circle:nth-child(3)');
                if (pulseRing) {
                    const animatePulse = pulseRing.querySelector('animate[attributeName="r"]');
                    if (animatePulse) {
                        animatePulse.setAttribute("values", `${2*scale};${6*scale};${2*scale}`);
                    }
                }
            }
            
            if (text) {
                text.setAttribute("x", 3.5 * scale);
                text.setAttribute("y", 4 * scale);
                text.setAttribute("font-size", 2.5 * scale);
                
                // Google Maps like dynamic visibility:
                // Hide minor labels if zoomed out (scale > 0.8), show Hubs always.
                if (scale > 0.8 && dataNode.type !== 'hub' && dataNode.type !== 'gateway' && dataNode.type !== 'virtual') {
                    text.style.opacity = "0";
                } else {
                    text.style.opacity = "1";
                }
                text.style.transition = "opacity 0.3s ease";
            }
        });
        
        // Scale standard lines
        this.edgesGroup.querySelectorAll('.map-edge').forEach(edgeGroup => {
            const line = edgeGroup.querySelector('line:first-child');
            const hitbox = edgeGroup.querySelector('line:nth-child(2)');
            if(line) line.setAttribute("stroke-width", 0.5 * scale);
            if(hitbox) hitbox.setAttribute("stroke-width", 4 * scale);
        });
        
        // Scale path lines
        this.pathGroup.querySelectorAll('line').forEach(line => {
            line.setAttribute("stroke-width", 1.5 * scale);
        });
    }

    getOrbitColor(orbit) {
        switch(orbit) {
            case 'cse': return 'var(--color-cse)';
            case 'civil': return 'var(--color-civil)';
            case 'ee': return 'var(--color-ee)';
            case 'aiml': return 'var(--color-aiml)';
            case 'me': return 'var(--color-me)';
            default: return 'var(--color-central)';
        }
    }

    drawNodes() {
        // Clear existing nodes
        while (this.nodesGroup.firstChild) {
            this.nodesGroup.removeChild(this.nodesGroup.firstChild);
        }

        for (const [id, node] of Object.entries(this.data.nodes)) {
            const group = document.createElementNS(this.svgNS, "g");
            group.setAttribute("class", "map-node");
            group.setAttribute("id", `node-${id}`);
            group.setAttribute("transform", `translate(${node.x}, ${node.y})`);
            
            const visualGroup = document.createElementNS(this.svgNS, "g");
            visualGroup.setAttribute("class", "map-node-visual");
            
            // Outer glow
            const glow = document.createElementNS(this.svgNS, "circle");
            glow.setAttribute("fill", this.getOrbitColor(node.orbit));
            glow.setAttribute("opacity", "0.3");
            
            // Inner core
            const circle = document.createElementNS(this.svgNS, "circle");
            circle.setAttribute("fill", this.getOrbitColor(node.orbit));
            
            visualGroup.appendChild(glow);
            visualGroup.appendChild(circle);

            // Special effect for virtual 'stuck' node
            if (node.type === "virtual") {
                const pulseRing = document.createElementNS(this.svgNS, "circle");
                pulseRing.setAttribute("fill", "none");
                pulseRing.setAttribute("stroke", "var(--neon-cyan)");
                pulseRing.setAttribute("stroke-width", "0.5");
                
                const animatePulse = document.createElementNS(this.svgNS, "animate");
                animatePulse.setAttribute("attributeName", "r");
                animatePulse.setAttribute("values", "2;6;2");
                animatePulse.setAttribute("dur", "1.5s");
                animatePulse.setAttribute("repeatCount", "indefinite");
                pulseRing.appendChild(animatePulse);

                const animateOpacity = document.createElementNS(this.svgNS, "animate");
                animateOpacity.setAttribute("attributeName", "opacity");
                animateOpacity.setAttribute("values", "1;0;1");
                animateOpacity.setAttribute("dur", "1.5s");
                animateOpacity.setAttribute("repeatCount", "indefinite");
                pulseRing.appendChild(animateOpacity);

                visualGroup.appendChild(pulseRing);
            }
            
            // Label
            const text = document.createElementNS(this.svgNS, "text");
            text.setAttribute("fill", "var(--text-primary)");
            text.setAttribute("font-family", "Inter, sans-serif");
            text.setAttribute("text-anchor", "start");
            text.style.pointerEvents = "none";
            text.textContent = node.name;
            
            visualGroup.appendChild(text);
            
            group.appendChild(visualGroup);
            this.nodesGroup.appendChild(group);
        }
    }

    drawEdges() {
        // Clear existing edges
        while (this.edgesGroup.firstChild) {
            this.edgesGroup.removeChild(this.edgesGroup.firstChild);
        }

        this.data.edges.forEach(edge => {
            const nodeA = this.data.nodes[edge.from];
            const nodeB = this.data.nodes[edge.to];
            
            if (nodeA && nodeB) {
                const group = document.createElementNS(this.svgNS, "g");
                group.setAttribute("class", "map-edge");

                const line = document.createElementNS(this.svgNS, "line");
                line.setAttribute("x1", nodeA.x);
                line.setAttribute("y1", nodeA.y);
                line.setAttribute("x2", nodeB.x);
                line.setAttribute("y2", nodeB.y);
                line.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
                
                const hitbox = document.createElementNS(this.svgNS, "line");
                hitbox.setAttribute("x1", nodeA.x);
                hitbox.setAttribute("y1", nodeA.y);
                hitbox.setAttribute("x2", nodeB.x);
                hitbox.setAttribute("y2", nodeB.y);
                hitbox.setAttribute("stroke", "transparent");
                hitbox.setAttribute("stroke-width", "5");
                hitbox.style.cursor = "pointer";
                
                // Visual feedback on hover
                hitbox.addEventListener("mouseenter", () => {
                    line.setAttribute("stroke", "rgba(0, 240, 255, 0.5)");
                });
                hitbox.addEventListener("mouseleave", () => {
                    line.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
                });
                
                // Click handler
                hitbox.addEventListener("click", (e) => {
                    // Prevent map drag/click from interfering if needed
                    e.stopPropagation(); 
                    if (this.onEdgeClick) {
                        this.onEdgeClick(edge, nodeA, nodeB);
                    }
                });
                
                group.appendChild(line);
                group.appendChild(hitbox);
                this.edgesGroup.appendChild(group);
            }
        });
    }

    highlightPath(pathArray) {
        // Clear previous path
        while (this.pathGroup.firstChild) {
            this.pathGroup.removeChild(this.pathGroup.firstChild);
        }
        
        this.highlightedNodes.clear();

        if (!pathArray || pathArray.length < 2) {
            this.updateView();
            return;
        }

        // Add to highlighted set
        pathArray.forEach(id => this.highlightedNodes.add(id));

        // Draw new path
        for (let i = 0; i < pathArray.length - 1; i++) {
            const nodeA = this.data.nodes[pathArray[i]];
            const nodeB = this.data.nodes[pathArray[i+1]];
            
            const line = document.createElementNS(this.svgNS, "line");
            line.setAttribute("x1", nodeA.x);
            line.setAttribute("y1", nodeA.y);
            line.setAttribute("x2", nodeB.x);
            line.setAttribute("y2", nodeB.y);
            line.setAttribute("stroke", "var(--neon-cyan)");
            line.setAttribute("stroke-dasharray", "4");
            
            // Animation for trajectory
            const animate = document.createElementNS(this.svgNS, "animate");
            animate.setAttribute("attributeName", "stroke-dashoffset");
            animate.setAttribute("from", "8");
            animate.setAttribute("to", "0");
            animate.setAttribute("dur", "1s");
            animate.setAttribute("repeatCount", "indefinite");
            
            line.appendChild(animate);
            this.pathGroup.appendChild(line);
        }

        this.updateView();
    }
}

window.MapController = MapController;
