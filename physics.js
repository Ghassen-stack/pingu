
/* =========================================
   PHYSICS.JS
   Physics Engine
========================================= */

export class Physics {

    constructor() {

        this.gravity = 1500;

        this.maxFallSpeed = 850;

    }


    // =====================================
    // UPDATE PHYSICS
    // =====================================

    update(player, deltaTime) {

        // Save previous position
        player.previousX = player.x;
        player.previousY = player.y;

        // Horizontal movement
        player.x += player.vx * deltaTime;

        // Apply gravity
        player.vy += this.gravity * deltaTime;

        // Limit falling speed
        player.vy = Math.min(
            player.vy,
            this.maxFallSpeed
        );

        // Vertical movement
        player.y += player.vy * deltaTime;

    }

}
