// ============================================
// PUBLIC TRANSPORT ROUTE FINDER
// File: router.js
// Routing algorithms: BFS and Dijkstra
// ============================================


// 1. BUILD THE TRANSPORT NETWORK
// Each route connection is stored in both directions.

function buildGraph() {
    const graph = new Map();

    function addStop(stop) {
        if (!graph.has(stop)) {
            graph.set(stop, []);
        }
    }

    for (const line of LINES) {
        for (let i = 0; i < line.stops.length; i++) {
            addStop(line.stops[i]);
        }

        for (let i = 0; i < line.stops.length - 1; i++) {
            const from = line.stops[i];
            const to = line.stops[i + 1];
            const time = line.times[i];

            graph.get(from).push({
                to,
                line: line.id,
                lineName: line.name,
                time
            });

            graph.get(to).push({
                to: from,
                line: line.id,
                lineName: line.name,
                time
            });
        }
    }

    return graph;
}


// 2. BREADTH-FIRST SEARCH (BFS)
// Finds a route using the fewest connections.

function bfsRoute(graph, source, destination) {
    if (!graph.has(source) || !graph.has(destination)) {
        return { found: false, legs: [], cost: 0, explored: 0 };
    }

    const queue = [source];
    let front = 0;

    const visited = new Set([source]);
    const parent = new Map();

    let explored = 0;

    while (front < queue.length) {
        const current = queue[front++];
        explored++;

        if (current === destination) {
            break;
        }

        for (const edge of graph.get(current)) {
            if (!visited.has(edge.to)) {
                visited.add(edge.to);

                parent.set(edge.to, {
                    previous: current,
                    edge
                });

                queue.push(edge.to);
            }
        }
    }

    if (!visited.has(destination)) {
        return { found: false, legs: [], cost: 0, explored };
    }

    const legs = [];
    let current = destination;

    while (current !== source) {
        const step = parent.get(current);

        legs.push({
            from: step.previous,
            to: current,
            line: step.edge.line,
            lineName: step.edge.lineName,
            time: step.edge.time
        });

        current = step.previous;
    }

    legs.reverse();

    const cost = legs.reduce((total, leg) => total + leg.time, 0);

    return {
        found: true,
        legs,
        cost,
        explored
    };
}


// 3. MIN-HEAP DATA STRUCTURE
// Keeps the lowest-cost item at the top.

class MinHeap {
    constructor() {
        this.items = [];
    }

    size() {
        return this.items.length;
    }

    push(item) {
        this.items.push(item);
        this.bubbleUp(this.items.length - 1);
    }

    pop() {
        if (this.items.length === 0) {
            return null;
        }

        const minimum = this.items[0];
        const last = this.items.pop();

        if (this.items.length > 0) {
            this.items[0] = last;
            this.bubbleDown(0);
        }

        return minimum;
    }

    bubbleUp(index) {
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (this.items[parent].cost <= this.items[index].cost) {
                break;
            }

            [this.items[parent], this.items[index]] =
                [this.items[index], this.items[parent]];

            index = parent;
        }
    }

    bubbleDown(index) {
        const length = this.items.length;

        while (true) {
            let smallest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (
                left < length &&
                this.items[left].cost < this.items[smallest].cost
            ) {
                smallest = left;
            }

            if (
                right < length &&
                this.items[right].cost < this.items[smallest].cost
            ) {
                smallest = right;
            }

            if (smallest === index) {
                break;
            }

            [this.items[index], this.items[smallest]] =
                [this.items[smallest], this.items[index]];

            index = smallest;
        }
    }
}


// 4. DIJKSTRA'S ALGORITHM
// Finds the minimum-cost route.
// A transfer penalty is added when changing lines.

function dijkstraRoute(graph, source, destination, penalty = 0) {
    if (!graph.has(source) || !graph.has(destination)) {
        return { found: false, legs: [], cost: 0, explored: 0 };
    }

    if (source === destination) {
        return { found: true, legs: [], cost: 0, explored: 0 };
    }

    const heap = new MinHeap();

    const distances = new Map();
    const parents = new Map();

    function stateKey(stop, line) {
        return JSON.stringify([stop, line]);
    }

    const startKey = stateKey(source, "");

    distances.set(startKey, 0);

    heap.push({
        stop: source,
        line: "",
        cost: 0,
        key: startKey
    });

    let explored = 0;
    let destinationKey = null;

    while (heap.size() > 0) {
        const current = heap.pop();

        // Ignore outdated heap entries.
        if (current.cost !== distances.get(current.key)) {
            continue;
        }

        explored++;

        if (current.stop === destination) {
            destinationKey = current.key;
            break;
        }

        for (const edge of graph.get(current.stop)) {
            const transferCost =
                current.line !== "" && current.line !== edge.line
                    ? penalty
                    : 0;

            const newCost = current.cost + edge.time + transferCost;
            const nextKey = stateKey(edge.to, edge.line);

            if (
                !distances.has(nextKey) ||
                newCost < distances.get(nextKey)
            ) {
                distances.set(nextKey, newCost);

                parents.set(nextKey, {
                    previousKey: current.key,
                    from: current.stop,
                    edge
                });

                heap.push({
                    stop: edge.to,
                    line: edge.line,
                    cost: newCost,
                    key: nextKey
                });
            }
        }
    }

    if (destinationKey === null) {
        return { found: false, legs: [], cost: 0, explored };
    }

    // Reconstruct the selected route.
    const legs = [];
    let currentKey = destinationKey;

    while (currentKey !== startKey) {
        const step = parents.get(currentKey);

        legs.push({
            from: step.from,
            to: step.edge.to,
            line: step.edge.line,
            lineName: step.edge.lineName,
            time: step.edge.time
        });

        currentKey = step.previousKey;
    }

    legs.reverse();

    return {
        found: true,
        legs,
        cost: distances.get(destinationKey),
        explored
    };
}


// 5. SUMMARISE THE ROUTE
// Groups consecutive connections on the same line.

function summariseRoute(legs) {
    if (legs.length === 0) {
        return {
            rides: [],
            transfers: 0,
            totalTime: 0,
            stopCount: 0
        };
    }

    const rides = [];

    for (const leg of legs) {
        const lastRide = rides[rides.length - 1];

        if (lastRide && lastRide.line === leg.line) {
            lastRide.stops.push(leg.to);
            lastRide.time += leg.time;
        } else {
            rides.push({
                line: leg.line,
                lineName: leg.lineName,
                stops: [leg.from, leg.to],
                time: leg.time
            });
        }
    }

    const totalTime = legs.reduce(
        (total, leg) => total + leg.time,
        0
    );

    return {
        rides,
        transfers: Math.max(0, rides.length - 1),
        totalTime,
        stopCount: legs.length
    };
}