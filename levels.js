
export const LEVELS = [
    {
        id: 1,
        name: "La banquise",
        difficulty: "Facile",

        platforms: [
            { x: 20, y: 72, width: 13 },
            { x: 43, y: 56, width: 13 },
            { x: 68, y: 72, width: 14 }
        ],

        fishes: [
            { x: 12, y: 80 },
            { x: 25, y: 62 },
            { x: 48, y: 48 },
            { x: 73, y: 62 },
            { x: 88, y: 80 }
        ],

        key: { x: 80, y: 62 },

        enemies: [
            { x: 36, minX: 30, maxX: 48, speed: 75 }
        ],

        hazards: [
            { x: 57, y: 81, width: 32, height: 30 }
        ],

        puzzle: {
            x: 50,
            y: 80,
            type: "choice",
            title: "Le défi du pingouin",
            question: "Quel langage est utilisé pour structurer une page web ?",
            options: ["CSS", "HTML", "Python"],
            answer: "HTML"
        },
        checkpoint: { x: 60, y: 79 },
        door: { x: 94, y: 77 }
    },

    {
        id: 2,
        name: "La grotte glacée",
        difficulty: "Moyenne",

        platforms: [
            { x: 15, y: 72, width: 12 },
            { x: 35, y: 58, width: 12 },
            { x: 55, y: 43, width: 12 },
            { x: 76, y: 60, width: 12 }
        ],

        fishes: [
            { x: 17, y: 80 },
            { x: 38, y: 50 },
            { x: 58, y: 35 },
            { x: 79, y: 52 },
            { x: 90, y: 80 },
            { x: 48, y: 80 }
        ],

        key: { x: 80, y: 52 },

        enemies: [
            { x: 27, minX: 20, maxX: 40, speed: 95 },
            { x: 65, minX: 55, maxX: 80, speed: 105 }
        ],

        hazards: [
            { x: 30, y: 81, width: 35, height: 30 },
            { x: 68, y: 81, width: 35, height: 30 }
        ],

        puzzle: {
            x: 50,
            y: 80,
            type: "form",
            title: "Le code secret",
            question: "Combien font 7 × 8 ?",
            answer: "56"
        },

        checkpoint: { x: 50, y: 79 },
        door: { x: 94, y: 77 }
    },

    {
        id: 3,
        name: "Le temple polaire",
        difficulty: "Difficile",

        platforms: [
            { x: 12, y: 70, width: 11 },
            { x: 30, y: 53, width: 11 },
            { x: 48, y: 37, width: 11 },
            { x: 68, y: 52, width: 11 },
            { x: 84, y: 70, width: 10 }
        ],

        fishes: [
            { x: 14, y: 78 },
            { x: 33, y: 45 },
            { x: 51, y: 29 },
            { x: 71, y: 44 },
            { x: 87, y: 62 },
            { x: 60, y: 80 },
            { x: 42, y: 80 }
        ],

        key: { x: 71, y: 44 },

        enemies: [
            { x: 22, minX: 15, maxX: 35, speed: 115 },
            { x: 57, minX: 45, maxX: 72, speed: 125 },
            { x: 82, minX: 75, maxX: 92, speed: 135 }
        ],

        hazards: [
            { x: 25, y: 81, width: 40, height: 30 },
            { x: 50, y: 81, width: 40, height: 30 },
            { x: 75, y: 81, width: 35, height: 30 }
        ],

        puzzle: {
            x: 60,
            y: 80,
            type: "list",
            title: "Le choix du gardien",
            question: "Sélectionne le bon élément pour structurer une page HTML.",
            options: ["<escape><p></escape>", "<escape><div></escape>", "<escape><html></escape>"],
            answer: "<html>"
        },

        
        checkpoint: { x: 55, y: 79 },
        door: { x: 94, y: 77 }
    }
];

export function getLevel(levelNumber) {
    return LEVELS.find(level => level.id === levelNumber) || LEVELS[0];
}

export function getTotalLevels() {
    return LEVELS.length;
}
