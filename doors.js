
/* =========================================
   DOORS.JS
   Locked Door System
========================================= */

export class Doors {

    constructor(container) {

        this.container = container;

        this.doors = [];

    }


    // =====================================
    // CREATE DOOR
    // =====================================

    create(x, y) {

        const element = document.createElement("div");

        element.className = "exit-door";

        element.textContent = "🚪";

        element.style.left = `${x}px`;

        element.style.top = `${y}px`;

        this.container.appendChild(element);


        const door = {

            x,

            y,

            width: 45,

            height: 55,

            element,

            unlocked: false

        };


        this.doors.push(door);

        return door;

    }


    // =====================================
    // UPDATE
    // =====================================

    update(player, game) {

        for (const door of this.doors) {

            const collision =

                player.x < door.x + door.width &&

                player.x + player.width > door.x &&

                player.y < door.y + door.height &&

                player.y + player.height > door.y;


            if (!collision) continue;


            if (door.unlocked) {

                game.completeLevel();

                continue;

            }


            if (game.keys > 0) {

                game.keys--;

                door.unlocked = true;

                door.element.textContent = "🚪";

                door.element.classList.add("unlocked");

                game.updateHUD();

                game.showMessage(

                    "🔓",

                    "Door unlocked! Enter again!"

                );

            } else {

                game.showMessage(

                    "🔒",

                    "You need a key!"

                );

            }

        }

    }


    // =====================================
    // RESET
    // =====================================

    reset() {

        this.doors.forEach(door => {

            door.element.remove();

        });

        this.doors = [];

    }

}
