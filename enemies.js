
/* =========================================
   ENEMIES.JS
   Enemy AI and Patrol System
========================================= */

export class Enemies {

    constructor(container) {

        this.container = container;

        this.enemies = [];

    }


    // =====================================
    // CREATE ENEMY
    // =====================================

    create(x, y, minX, maxX, speed = 80) {

        const element = document.createElement("div");

        element.className = "enemy";

        element.textContent = "👾";

        element.style.left = `${x}px`;

        element.style.top = `${y}px`;

        this.container.appendChild(element);


        const enemy = {

            x,

            y,

            width: 35,

            height: 35,

            minX,

            maxX,

            speed,

            direction: 1,

            element

        };


        this.enemies.push(enemy);

        return enemy;

    }


    // =====================================
    // UPDATE ENEMIES
    // =====================================

    update(deltaTime, player, game) {

        for (const enemy of this.enemies) {

            enemy.x +=
                enemy.speed *
                enemy.direction *
                deltaTime;


            // Patrol boundaries

            if (enemy.x >= enemy.maxX) {

                enemy.x = enemy.maxX;

                enemy.direction = -1;

            }


            if (enemy.x <= enemy.minX) {

                enemy.x = enemy.minX;

                enemy.direction = 1;

            }


            // Render

            enemy.element.style.left =
                `${enemy.x}px`;


            // Direction animation

            enemy.element.style.transform =
                enemy.direction === -1
                    ? "scaleX(-1)"
                    : "scaleX(1)";


            // Collision with player

            const collision =

                player.x < enemy.x + enemy.width &&

                player.x + player.width > enemy.x &&

                player.y < enemy.y + enemy.height &&

                player.y + player.height > enemy.y;


            if (collision) {

                game.damagePlayer();

            }

        }

    }


    // =====================================
    // RESET
    // =====================================

    reset() {

        this.enemies.forEach(enemy => {

            enemy.element.remove();

        });

        this.enemies = [];

    }

}
