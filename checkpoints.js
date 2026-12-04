
/* =========================================
   CHECKPOINTS.JS
   Save and Respawn System
========================================= */

export class Checkpoints {

    constructor(container) {

        this.container = container;

        this.checkpoints = [];

        this.activeCheckpoint = null;

    }


    // =====================================
    // CREATE CHECKPOINT
    // =====================================

    create(x, y) {

        const element = document.createElement("div");

        element.className = "checkpoint";

        element.textContent = "🚩";

        element.style.left = `${x}px`;

        element.style.top = `${y}px`;

        this.container.appendChild(element);


        const checkpoint = {

            x,

            y,

            width: 35,

            height: 40,

            element,

            activated: false

        };


        this.checkpoints.push(checkpoint);

        return checkpoint;

    }


    // =====================================
    // UPDATE
    // =====================================

    update(player, game) {

        for (const checkpoint of this.checkpoints) {

            const collision =

                player.x < checkpoint.x + checkpoint.width &&

                player.x + player.width > checkpoint.x &&

                player.y < checkpoint.y + checkpoint.height &&

                player.y + player.height > checkpoint.y;


            if (collision && !checkpoint.activated) {

                this.activate(checkpoint, game);

            }

        }

    }


    // =====================================
    // ACTIVATE CHECKPOINT
    // =====================================

    activate(checkpoint, game) {

        this.checkpoints.forEach(item => {

            item.activated = false;

            item.element.textContent = "🚩";

        });


        checkpoint.activated = true;

        checkpoint.element.textContent = "🏁";

        this.activeCheckpoint = checkpoint;


        game.respawnPoint = {

            x: checkpoint.x,

            y: checkpoint.y - 55

        };


        game.showMessage(

            "🏁",

            "Checkpoint activated!"

        );

    }


    // =====================================
    // RESET
    // =====================================

    reset() {

        this.checkpoints.forEach(checkpoint => {

            checkpoint.element.remove();

        });

        this.checkpoints = [];

        this.activeCheckpoint = null;

    }

}
