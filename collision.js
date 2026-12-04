
/* =========================================
   COLLISION.JS
   Collision Detection System
========================================= */

export class Collision {


    // =====================================
    // AABB COLLISION
    // =====================================

    static intersects(a, b) {

        return (

            a.x < b.x + b.width &&

            a.x + a.width > b.x &&

            a.y < b.y + b.height &&

            a.y + a.height > b.y

        );

    }


    // =====================================
    // RESOLVE COLLISIONS
    // =====================================

    static resolve(player, platforms, worldWidth, worldHeight) {

        player.isGrounded = false;

        // World boundaries
        player.x = Math.max(
            0,
            Math.min(
                player.x,
                worldWidth - player.width
            )
        );


        for (const platform of platforms) {

            const playerBox = {
                x: player.x,
                y: player.y,
                width: player.width,
                height: player.height
            };

            if (!this.intersects(playerBox, platform)) {
                continue;
            }


            const previousBottom =
                player.previousY + player.height;

            const previousTop =
                player.previousY;

            const previousRight =
                player.previousX + player.width;

            const previousLeft =
                player.previousX;


            // Landing on top of a platform

            if (
                player.vy >= 0 &&
                previousBottom <= platform.y + 5
            ) {

                player.y = platform.y - player.height;

                player.land();

            }


            // Hitting the bottom of a platform

            else if (
                player.vy < 0 &&
                previousTop >= platform.y + platform.height - 5
            ) {

                player.y = platform.y + platform.height;

                player.vy = 0;

            }


            // Collision with platform sides

            else if (previousRight <= platform.x + 5) {

                player.x = platform.x - player.width;

                player.vx = 0;

            }

            else if (
                previousLeft >= platform.x + platform.width - 5
            ) {

                player.x = platform.x + platform.width;

                player.vx = 0;

            }

        }


        // World floor
        // Prevent Pingu from falling outside the world.

        if (player.y + player.height >= worldHeight) {

            player.y = worldHeight - player.height;

            player.land();

        }

    }

}
