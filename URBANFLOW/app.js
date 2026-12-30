document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. CONNECT HTML ELEMENTS
    // ==========================================

    const sourceSelect = document.getElementById("source");
    const destinationSelect = document.getElementById("destination");
    const algorithmSelect = document.getElementById("algorithm");
    const penaltyInput = document.getElementById("penalty");
    const routeForm = document.getElementById("routeForm");
    const resultContainer = document.getElementById("result");
    const networkMap = document.getElementById("networkMap");

    // Build the transport network graph.
    const graph = buildGraph(LINES);

    // ==========================================
    // 2. POPULATE THE STOP DROPDOWNS
    // ==========================================

    const allStops = [...new Set(
        LINES.flatMap(line => line.stops)
    )].sort();

    function populateStops() {
        allStops.forEach(stop => {
            const sourceOption = document.createElement("option");
            sourceOption.value = stop;
            sourceOption.textContent = stop;

            const destinationOption = document.createElement("option");
            destinationOption.value = stop;
            destinationOption.textContent = stop;

            sourceSelect.appendChild(sourceOption);
            destinationSelect.appendChild(destinationOption);
        });

        sourceSelect.value = "Durg Station";
        destinationSelect.value = "Civic Centre";
    }

    // ==========================================
    // 3. GROUP ROUTE LEGS INTO TRANSPORT RIDES
    // ==========================================

    function groupRides(legs) {
        const rides = [];

        legs.forEach(leg => {
            const lastRide = rides[rides.length - 1];

            if (lastRide && lastRide.line === leg.line) {
                lastRide.stops.push(leg.to);
                lastRide.time += Number(leg.time) || 0;
            } else {
                rides.push({
                    line: leg.line,
                    stops: [leg.from, leg.to],
                    time: Number(leg.time) || 0
                });
            }
        });

        return rides;
    }

    // ==========================================
    // 4. DISPLAY THE ROUTE RESULT
    // ==========================================

    function displayResult(result, algorithm, penalty) {
        if (!result.found) {
            resultContainer.innerHTML = `
                <div class="empty-result">
                    <h3>No Route Found</h3>
                    <p>There is no available connection between these stops.</p>
                </div>
            `;
            return;
        }

        const rides = groupRides(result.legs);
        const totalTime = result.legs.reduce(
            (sum, leg) => sum + (Number(leg.time) || 0), 0
        );

        const transfers = Math.max(0, rides.length - 1);
        const connections = result.legs.length;

        const routeDetails = rides.map((ride, index) => `
            <div class="route-step">
                <h4>${index + 1}. ${escapeHTML(ride.line)}</h4>
                <p>
                    ${escapeHTML(ride.stops[0])}
                    → ${escapeHTML(ride.stops[ride.stops.length - 1])}
                </p>
                <small>
                    ${ride.stops.length - 1} connection(s) ·
                    ${ride.time} min
                </small>
            </div>
        `).join("");

        const algorithmName = algorithm === "bfs"
            ? "Fewest Stops (BFS)"
            : "Least Travel Time (Dijkstra)";

        const routeCost = algorithm === "bfs"
            ? totalTime
            : result.cost;

        resultContainer.innerHTML = `
            <div class="route-result">
                <h3>Route Found Successfully</h3>

                <div class="result-stats">
                    <div class="stat-card">
                        <strong>${totalTime} min</strong>
                        <span>Travel Time</span>
                    </div>

                    <div class="stat-card">
                        <strong>${connections}</strong>
                        <span>Connections</span>
                    </div>

                    <div class="stat-card">
                        <strong>${transfers}</strong>
                        <span>Transfers</span>
                    </div>
                </div>

                <div class="route-information">
                    <p><strong>From:</strong> ${escapeHTML(sourceSelect.value)}</p>
                    <p><strong>To:</strong> ${escapeHTML(destinationSelect.value)}</p>
                    <p><strong>Route preference:</strong> ${algorithmName}</p>
                    <p><strong>Route cost:</strong> ${routeCost} min</p>
                    ${algorithm === "dijkstra"
                        ? `<p><strong>Line-change penalty:</strong> ${penalty} min</p>`
                        : ""}
                    <p><strong>Stops explored:</strong> ${result.explored}</p>
                </div>

                <h3>Journey Instructions</h3>
                <div class="route-steps">
                    ${routeDetails}
                </div>
            </div>
        `;
    }

    // Prevent stop names from being interpreted as HTML.
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    // ==========================================
    // 5. DRAW THE TRANSPORT NETWORK MAP
    // ==========================================

    function drawMap(highlightedLegs = []) {
        const svgNS = "http://www.w3.org/2000/svg";

        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 1440 780");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", "Public transport network map");

        // Draw each metro and bus route.
        LINES.forEach(line => {
            for (let i = 0; i < line.stops.length - 1; i++) {
                const from = line.stops[i];
                const to = line.stops[i + 1];

                const start = POS[from];
                const end = POS[to];

                if (!start || !end) continue;

                const isHighlighted = highlightedLegs.some(leg =>
                    leg.line === line.id &&
                    (
                        (leg.from === from && leg.to === to) ||
                        (leg.from === to && leg.to === from)
                    )
                );

                const path = document.createElementNS(svgNS, "line");
                path.setAttribute("x1", start[0]);
                path.setAttribute("y1", start[1]);
                path.setAttribute("x2", end[0]);
                path.setAttribute("y2", end[1]);
                path.setAttribute("stroke", line.color);
                path.setAttribute("stroke-width", isHighlighted ? "9" : "5");
                path.setAttribute("stroke-linecap", "round");
                path.setAttribute("opacity", isHighlighted ? "1" : "0.8");

                svg.appendChild(path);
            }
        });

        // Draw all transport stops.
        Object.entries(POS).forEach(([stop, position]) => {
            const [x, y] = position;

            const circle = document.createElementNS(svgNS, "circle");
            circle.setAttribute("cx", x);
            circle.setAttribute("cy", y);
            circle.setAttribute("r", "8");
            circle.setAttribute("fill", "#ffffff");
            circle.setAttribute("stroke", "#263445");
            circle.setAttribute("stroke-width", "3");

            svg.appendChild(circle);

            const label = document.createElementNS(svgNS, "text");
            label.setAttribute("x", x + 12);
            label.setAttribute("y", y - 10);
            label.setAttribute("font-size", "15");
            label.setAttribute("font-family", "Arial, sans-serif");
            label.setAttribute("fill", "#243247");
            label.textContent = stop;

            svg.appendChild(label);
        });

        // Replace the previous map with the updated map.
        networkMap.innerHTML = "";
        networkMap.appendChild(svg);
    }

    // ==========================================
    // 6. HANDLE ROUTE SEARCH
    // ==========================================

    routeForm.addEventListener("submit", event => {
        event.preventDefault();

        const source = sourceSelect.value;
        const destination = destinationSelect.value;
        const algorithm = algorithmSelect.value;

        const penalty = Math.max(
            0,
            Number(penaltyInput.value) || 0
        );

        // Check that two different stops are selected.
        if (!source || !destination) {
            resultContainer.innerHTML = `
                <div class="empty-result">
                    <h3>Select Both Stops</h3>
                    <p>Please choose a starting point and destination.</p>
                </div>
            `;
            return;
        }

        if (source === destination) {
            resultContainer.innerHTML = `
                <div class="empty-result">
                    <h3>Same Starting and Destination Stop</h3>
                    <p>Please select two different stops.</p>
                </div>
            `;
            drawMap();
            return;
        }

        let result;

        // Select the requested routing algorithm.
        if (algorithm === "bfs") {
            result = bfsRoute(graph, source, destination);
        } else {
            result = dijkstraRoute(
                graph,
                source,
                destination,
                penalty
            );
        }

        displayResult(result, algorithm, penalty);

        // Highlight the selected route on the map.
        drawMap(result.found ? result.legs : []);
    });

    // ==========================================
    // 7. INITIALIZE THE APPLICATION
    // ==========================================

    populateStops();
    drawMap();

});