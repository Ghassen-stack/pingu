
/* =========================================
   HAZARDS.JS
   Trap and Damage System
========================================= */

export class Hazards {

    constructor(container) {

        this.container = container;

        this.items = [];

    }


    // =====================================
    // CREATE HAZARD
    // =====================================

    create(x, y, width = 35, height = 30) {

        const element = document.createElement("div");

        element.className = "hazard";

        element.textContent = "🔺";

        element.style.left = `${x}px`;

        element.style.top = `${y}px`;

        element.style.width = `${width}px`;

        element.style.height = `${height}px`;

        this.container.appendChild(element);


        const hazard = {

            x,

            y,

            width,

            height,

            element

        };


        this.items.push(hazard);

    }


    // =====================================
    // CHECK COLLISIONS
    // =====================================

    update(player, game) {

        for (const hazard of this.items) {

            const collision =

                player.x < hazard.x + hazard.width &&

                player.x + player.width > hazard.x &&

                player.y < hazard.y + hazard.height &&

                player.y + player.height > hazard.y;


            if (collision) {

                game.damagePlayer();

            }

        }

    }


    // =====================================
    // RESET
    // =====================================

    reset() {

        this.items.forEach(hazard => {

            hazard.element.remove();

        });

        this.items = [];

    }

}
