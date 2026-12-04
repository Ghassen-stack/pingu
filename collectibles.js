
/* =========================================
   COLLECTIBLES.JS
   Fish and Key Collection System
========================================= */

export class Collectibles {

    constructor(container) {

        this.container = container;

        this.items = [];

    }


    // =====================================
    // CREATE COLLECTIBLE
    // =====================================

    create(type, x, y) {

        const config = {

            fish: {
                icon: "🐟",
                points: 10,
                width: 28,
                height: 28
            },

            key: {
                icon: "🔑",
                points: 0,
                width: 30,
                height: 30
            }

        };

        const settings = config[type];

        if (!settings) return;


        const element = document.createElement("span");

        element.className = `collectible ${type}`;

        element.textContent = settings.icon;

        element.style.left = `${x}px`;

        element.style.top = `${y}px`;

        this.container.appendChild(element);


        const item = {

            type,

            x,

            y,

            width: settings.width,

            height: settings.height,

            points: settings.points,

            element,

            collected: false

        };


        this.items.push(item);

        return item;

    }


    // =====================================
    // CHECK COLLECTION
    // =====================================

    update(player, game) {

        for (const item of this.items) {

            if (item.collected) continue;


            const collision =

                player.x < item.x + item.width &&

                player.x + player.width > item.x &&

                player.y < item.y + item.height &&

                player.y + player.height > item.y;


            if (collision) {

                this.collect(item, game);

            }

        }

    }


    // =====================================
    // COLLECT ITEM
    // =====================================

    collect(item, game) {

        item.collected = true;


        // Animation
        item.element.classList.add("collected");


        if (item.type === "fish") {

            game.score += item.points;

            game.fish++;

        }


        if (item.type === "key") {

            game.keys++;

        }


        game.updateHUD();


        game.showMessage(

            item.type === "fish" ? "🐟" : "🔑",

            item.type === "fish"
                ? "+10 points!"
                : "You found a key!"

        );


        setTimeout(() => {

            item.element.remove();

        }, 250);

    }


    // =====================================
    // RESET
    // =====================================

    reset() {

        this.items.forEach(item => {

            item.element.remove();

        });

        this.items = [];

    }

}
