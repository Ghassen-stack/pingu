
/* =========================================
   PLAYER.JS
   Player Controller - Pingu
========================================= */

export class Player {

    constructor(container) {

        this.controlBindings = [];
        this.container = container;

        // Dimensions
        this.width = 42;
        this.height = 55;

        // Position
        this.x = 30;
        this.y = 315;

        // Velocity
        this.vx = 0;
        this.vy = 0;

        // Movement
        this.speed = 260;
        this.jumpForce = 560;

        // State
        this.isGrounded = false;
        this.jumpCount = 0;
        this.maxJumps = 2;

        this.facing = "right";

        this.keys = {
            left: false,
            right: false
        };

        this.jumpRequested = false;

        // Create HTML element
        this.element = document.createElement("div");

        this.element.className = "player";
        this.element.textContent = "🐧";

        this.element.setAttribute("role", "img");
        this.element.setAttribute("aria-label", "Pingu");

        this.container.appendChild(this.element);

        // Input listeners
        this.bindControls();

        this.render();

    }


    // =====================================
    // KEYBOARD AND TOUCH CONTROLS
    // =====================================

    bindControls() {

        this.keyDownHandler = (event) => {

            const key = event.key.toLowerCase();

            if (["arrowleft", "arrowright", "arrowup", " "].includes(key)) {
                event.preventDefault();
            }

            if (key === "arrowleft" || key === "a") {
                this.keys.left = true;
            }

            if (key === "arrowright" || key === "d") {
                this.keys.right = true;
            }

            if (
                key === "arrowup" ||
                key === " " ||
                key === "w"
            ) {
                if (!event.repeat) {
                    this.jumpRequested = true;
                }
            }

        };


        this.keyUpHandler = (event) => {

            const key = event.key.toLowerCase();

            if (key === "arrowleft" || key === "a") {
                this.keys.left = false;
            }

            if (key === "arrowright" || key === "d") {
                this.keys.right = false;
            }

        };


        document.addEventListener(
            "keydown",
            this.keyDownHandler
        );

        document.addEventListener(
            "keyup",
            this.keyUpHandler
        );


        // Touch / mouse movement buttons

        this.bindMovementButton("left-button", "left");
        this.bindMovementButton("right-button", "right");


        // Jump button

        this.jumpButton = document.getElementById("jump-button");

        this.jumpPointerHandler = (event) => {

            event.preventDefault();

            if (!event.repeat) {
                this.jumpRequested = true;
            }

        };

        this.jumpButton.addEventListener(
            "pointerdown",
            this.jumpPointerHandler
        );

    }


    // =====================================
    // MOVEMENT BUTTON
    // =====================================

    bindMovementButton(buttonId, direction) {

        const button = document.getElementById(buttonId);

        const start = (event) => {

            event.preventDefault();

            this.keys[direction] = true;

            if (button.setPointerCapture && event.pointerId !== undefined) {
                button.setPointerCapture(event.pointerId);
            }

        };

        const stop = (event) => {

            event.preventDefault();

            this.keys[direction] = false;

        };

        this.controlBindings.push({
            button,
            start,
            stop
    });

        button.addEventListener("pointerdown", start);

        button.addEventListener("pointerup", stop);

        button.addEventListener("pointercancel", stop);

        button.addEventListener("lostpointercapture", stop);

        this[`${direction}ButtonStop`] = stop;

    }


    // =====================================
    // UPDATE INPUT
    // =====================================

    updateInput() {

        this.vx = 0;

        if (this.keys.left) {
            this.vx = -this.speed;
            this.facing = "left";
        }

        if (this.keys.right) {
            this.vx = this.speed;
            this.facing = "right";
        }

        if (this.jumpRequested) {

            this.jump();

            this.jumpRequested = false;

        }

    }


    // =====================================
    // JUMP / DOUBLE JUMP
    // =====================================

    jump() {

        if (this.jumpCount >= this.maxJumps) {
            return;
        }

        this.vy = -this.jumpForce;

        this.isGrounded = false;

        this.jumpCount++;

        this.element.classList.add("jumping");

    }


    // =====================================
    // LANDING
    // =====================================

    land() {

        this.isGrounded = true;

        this.jumpCount = 0;

        this.vy = 0;

        this.element.classList.remove("jumping");

    }


    // =====================================
    // RENDER PLAYER
    // =====================================

    render() {

        this.element.style.left = `${this.x}px`;

        this.element.style.top = `${this.y}px`;

        this.element.classList.toggle(
            "facing-left",
            this.facing === "left"
        );

    }


    // =====================================
    // DESTROY PLAYER
    // =====================================

    destroy() {

        document.removeEventListener(
            "keydown",
            this.keyDownHandler
        );

        document.removeEventListener(
            "keyup",
            this.keyUpHandler
        );

        this.jumpButton.removeEventListener(
            "pointerdown",
            this.jumpPointerHandler
        );


        this.controlBindings.forEach(({button, start, stop}) => {
            button.removeEventListener("pointerdown", start);
            button.removeEventListener("pointerup", stop);
            button.removeEventListener("pointercancel", stop);
            button.removeEventListener("lostpointercapture", stop);
        });
        this.element.remove();

    }

}

