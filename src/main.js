const nodes = [
    { id: "Ali" },
    { id: "Sara" },
    { id: "Umar" },
    { id: "Hassan" },
    { id: "Ayesha" },
    { id: "Zain" },
    { id: "Fatima" },
];

const edges = [
    { source: "Ali", target: "Sara" },
    { source: "Ali", target: "Umar" },
    { source: "Sara", target: "Hassan" },
    { source: "Umar", target: "Ayesha" },
    { source: "Hassan", target: "Zain" },
    { source: "Ayesha", target: "Zain" },
    { source: "Zain", target: "Fatima" },
];

const centerId = "Ali";

function computeLevels(centerId, nodes, edges) {
    const adj = new Map();
    for (const n of nodes) adj.set(n.id, []);

    for (const e of edges) {
        adj.get(e.source)?.push(e.target);
        adj.get(e.target)?.push(e.source);
    }

    const level = new Map();
    level.set(centerId, 0);
    const q = [centerId];

    while (q.length) {
        const v = q.shift();
        const lv = level.get(v);
        for (const nei of adj.get(v) || []) {
            if (!level.has(nei)) {
                level.set(nei, lv + 1);
                q.push(nei);
            }
        }
    }

    return level;
}

console.log(computeLevels(centerId, nodes, edges));