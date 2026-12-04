/* =========================================
   GAME.JS
   Main Game Engine - Version 2
========================================= */
import { Puzzles } from "./puzzles.js";
import { getLevel, getTotalLevels } from "./levels.js";
import { Player } from "./player.js";
import { Physics } from "./physics.js";
import { Collision } from "./collision.js";

import { Collectibles } from "./collectibles.js";
import { Enemies } from "./enemies.js";
import { Hazards } from "./hazards.js";
import { Checkpoints } from "./checkpoints.js";
import { Doors } from "./doors.js";


const Game = {

    // =====================================
    // GAME STATE
    // =====================================

    isRunning: false,
    isPaused: false,

    score: 0,
    lives: 3,
    fish: 0,
    keys: 0,

    currentLevel: 1,

    player: null,

    physics: new Physics(),

    platforms: [],

    animationFrame: null,
    lastTime: 0,

    world: null,
    objectsContainer: null,

    // Damage protection
    invulnerable: false,
    invulnerabilityTime: 0,

    // Respawn position
    respawnPoint: {
        x: 30,
        y: 315
    },

    // Gameplay systems
    collectibles: null,
    enemies: null,
    hazards: null,
    checkpoints: null,
    doors: null,


    // =====================================
    // INITIALIZATION
    // =====================================

    start() {

        this.stopLoop();

        this.destroyPlayer();

        this.world = document.getElementById("game-world");

        this.objectsContainer =
            document.getElementById("game-objects");


        this.isRunning = true;
        this.isPaused = false;

        this.score = 0;
        this.lives = 3;
        this.fish = 0;
        this.keys = 0;

        this.currentLevel = 1;

        this.invulnerable = false;
        this.invulnerabilityTime = 0;

        this.respawnPoint = {
            x: 30,
            y: 315
        };

        if (this.puzzles) {
            this.puzzles.reset();
        }

        // Clear old objects
        this.objectsContainer.replaceChildren();

        this.platforms = [];


        // Create gameplay systems
        this.collectibles =
            new Collectibles(this.objectsContainer);

        this.enemies =
            new Enemies(this.objectsContainer);

        this.hazards =
            new Hazards(this.objectsContainer);
        
        this.puzzles = 
            new Puzzles(this.objectsContainer);

        this.checkpoints =
            new Checkpoints(this.objectsContainer);

        this.doors =
            new Doors(this.objectsContainer);


        // Create level
        this.createLevel();


        // Create player
        this.player = new Player(this.objectsContainer);

        this.player.x = this.respawnPoint.x;
        this.player.y = this.respawnPoint.y;
        this.player.render();


        // Update interface
        this.updateHUD();

        document.getElementById("gameover-modal")
            .classList.add("hidden");

        document.getElementById("victory-modal")
            .classList.add("hidden");


        // Start game loop
        this.lastTime = performance.now();

        this.loop(this.lastTime);


        this.showMessage(
            "❄️",
            "Welcome to Frozen Forest!"
        );

    },


    // =====================================
    // CREATE LEVEL
    // =====================================

    createLevel() {
        const level = getLevel(this.currentLevel);

        const width = this.world.clientWidth;
        const height = this.world.clientHeight;

        // Nettoyer les anciens objets
// Sauvegarder le personnage et son conteneur
const playerElement = this.player?.element;
const playerParent = playerElement?.parentElement;

// Retirer temporairement Pingu avant de nettoyer le niveau
if (playerElement) {
    playerElement.remove();
}

// Nettoyer les anciens objets
this.objectsContainer.innerHTML = "";

this.platforms = [];

        // Fonction pour convertir les pourcentages
        const X = percent => width * percent / 100;
        const Y = percent => height * percent / 100;

        // Sol principal
        this.createPlatform(
            0,
            height - 50,
            width,
            50
        );

        // Plateformes du niveau
        const tags = ["p", "button", "ul", "form", "p"];
        level.platforms.forEach((platform, index) => {
            this.createPlatform(
                X(platform.x),
                Y(platform.y),
                X(platform.width),
                18,
                tags[index % tags.length]
            );
        });

        // Poissons
        level.fishes.forEach(fish => {
            this.collectibles.create(
                "fish",
                X(fish.x),
                Y(fish.y)
            );
        });

        // Clé
        this.collectibles.create(
            "key",
            X(level.key.x),
            Y(level.key.y)
        );

        // Ennemis
        level.enemies.forEach(enemy => {
            this.enemies.create(
                X(enemy.x),
                Y(80),
                X(enemy.minX),
                X(enemy.maxX),
                enemy.speed
            );
        });

        // Dangers
        level.hazards.forEach(hazard => {
            this.hazards.create(
                X(hazard.x),
                Y(hazard.y),
                hazard.width,
                hazard.height
            );
        });

        // Checkpoint
        this.checkpoints.create(
            X(level.checkpoint.x),
            Y(level.checkpoint.y)
        );

        // Puzzle du niveau
        this.puzzles.create(
            level.puzzle.type,
            X(level.puzzle.x),
            Y(level.puzzle.y),
            level.puzzle
        );

        // Porte de sortie
        this.doors.create(
            X(level.door.x),
            Y(level.door.y)
        );

        // Position de départ
        this.respawnPoint = {
            x: 30,
            y: height - 105
        };

        // Nom du niveau
        const levelName = document.getElementById("level-name");

        if (levelName) {
            levelName.textContent =
                `Niveau ${level.id} : ${level.name}`;
        }

        console.log(
            `Niveau ${level.id} chargé : ${level.name}`
        );
        // Réinsérer Pingu dans son conteneur d'origine
if (playerElement && playerParent) {
    playerParent.appendChild(playerElement);
}
    },


    // =====================================
    // GAME LOOP
    // =====================================

    loop(timestamp) {

        if (!this.isRunning || this.isPaused) {
            return;
        }


        const deltaTime = Math.min(
            (timestamp - this.lastTime) / 1000,
            0.032
        );

        this.lastTime = timestamp;


        this.update(deltaTime);


        if (this.isRunning && !this.isPaused) {

            this.animationFrame =
                requestAnimationFrame(
                    (time) => this.loop(time)
                );

        }

    },


    // =====================================
    // UPDATE
    // =====================================

    update(deltaTime) {

        if (!this.player) return;


        const worldWidth = this.world.clientWidth;
        const worldHeight = this.world.clientHeight;


        // 1. Update player input
        this.player.updateInput();


        // 2. Physics
        this.physics.update(
            this.player,
            deltaTime
        );


        // 3. Platform collisions
        Collision.resolve(
            this.player,
            this.platforms,
            worldWidth,
            worldHeight
        );


        // <button> : trampoline
        const feet = this.player.y + this.player.height;
        const onButton = this.player.isGrounded && this.platforms.some(p =>
            p.element.tagName === "BUTTON" &&
            Math.abs(feet - p.y) < 1 &&
            this.player.x + this.player.width > p.x &&
            this.player.x < p.x + p.width);
        if (onButton) {
            this.player.vy = -750;
            this.player.isGrounded = false;
            this.player.jumpCount = 1;
        }

        // 4. Update invulnerability
        if (this.invulnerable) {

            this.invulnerabilityTime -= deltaTime;

            if (this.invulnerabilityTime <= 0) {

                this.invulnerable = false;

                this.player.element.style.opacity = "1";

            }

        }


        // 5. Collectibles
        this.collectibles.update(this.player, this);


        // 6. Enemies
        this.enemies.update(
            deltaTime,
            this.player,
            this
        );


        // 7. Hazards
        this.hazards.update(
            this.player,
            this
        );


        // 8. Checkpoints
        this.checkpoints.update(
            this.player,
            this
        );
        this.puzzles.update(this.player, this);

        // 9. Doors
        this.doors.update(
            this.player,
            this
        );


        // 10. Render player
        this.player.render();

    },


    // =====================================
    // DAMAGE PLAYER
    // =====================================

    damagePlayer() {

        if (this.invulnerable || !this.isRunning) {
            return;
        }


        this.lives--;

        this.invulnerable = true;

        this.invulnerabilityTime = 1.5;


        this.player.element.style.opacity = "0.4";


        this.updateHUD();


        this.showMessage(
            "💔",
            "Ouch! Pingu lost a life!"
        );


        if (this.lives <= 0) {

            this.gameOver();

            return;

        }


        // Respawn
        this.player.x = this.respawnPoint.x;
        this.player.y = this.respawnPoint.y;

        this.player.vx = 0;
        this.player.vy = 0;

        this.player.jumpCount = 0;
        this.player.isGrounded = false;

        this.player.render();

    },


    // =====================================
    // GAME OVER
    // =====================================

    gameOver() {

        this.isRunning = false;

        this.stopLoop();

        document.getElementById("final-score")
            .textContent = this.score;

        document.getElementById("gameover-modal")
            .classList.remove("hidden");

    },


    // =====================================
    // COMPLETE LEVEL
    // =====================================


completeLevel() {
    if (!this.isRunning) return;

    this.stopLoop();

    // Dernier niveau terminé
    if (this.currentLevel >= getTotalLevels()) {
        this.gameVictory();
        return;
    }

    const completedLevel = this.currentLevel;

    this.showMessage(
        `🎉 Niveau ${completedLevel} terminé ! Prépare-toi pour la suite.`
    );

    // Charger le prochain niveau après un court délai
    setTimeout(() => {
        // Éviter de charger un niveau si le joueur a redémarré
        if (
            !this.isRunning &&
            this.currentLevel === completedLevel
        ) {
            this.nextLevel();
        }
    }, 1800);
},


nextLevel() {
    // Passer au niveau suivant
    this.currentLevel++;

    // Réinitialiser les systèmes du niveau précédent
    this.collectibles.reset();
    this.enemies.reset();
    this.hazards.reset();
    this.checkpoints.reset();
    this.doors.reset();
    this.puzzles.reset();

    // Réinitialiser les clés du niveau
    this.keys = 0;

    // Préparer le nouveau niveau
    this.createLevel();

    // Repositionner Pingu
    this.player.x = this.respawnPoint.x;
    this.player.y = this.respawnPoint.y;

    this.player.vx = 0;
    this.player.vy = 0;
    this.player.jumpCount = 0;
    this.player.isGrounded = false;

    this.player.render();
    this.player.element.style.opacity = "1";

    // Réinitialiser l'état du jeu
    this.invulnerable = false;
    this.invulnerabilityTime = 0;
    this.isPaused = false;
    this.isRunning = true;

    // Actualiser le HUD
    this.updateHUD();

    this.showMessage(
        `❄️ Niveau ${this.currentLevel} : ${getLevel(this.currentLevel).name}`
    );

    // Relancer la boucle du jeu
    this.lastTime = 0;

    this.animationFrame = requestAnimationFrame(
        this.loop.bind(this)
    );
},


gameVictory() {
    this.stopLoop();

    const victoryScore = document.getElementById("victory-score");

    if (victoryScore) {
        victoryScore.textContent = this.score;
    }

    const victoryModal = document.getElementById("victory-modal");

    if (victoryModal) {
        victoryModal.classList.remove("hidden");
    }

    this.showMessage("🏆 Félicitations ! Tu as terminé tous les niveaux !");
},



    // =====================================
    // PAUSE
    // =====================================

    pause() {

        if (!this.isRunning || this.isPaused) return;

        this.isPaused = true;

        this.stopLoop();

    },


    // =====================================
    // RESUME
    // =====================================

    resume() {

        if (!this.isPaused) return;

        this.isPaused = false;
        this.isRunning = true;

        this.lastTime = performance.now();

        this.loop(this.lastTime);

    },


    // =====================================
    // RESTART
    // =====================================

    restart() {

        this.stopLoop();

        this.destroyPlayer();

        this.start();

    },


    // =====================================
    // STOP LOOP
    // =====================================

    stopLoop() {

        this.isRunning = false;
        if (this.animationFrame !== null) {

            cancelAnimationFrame(this.animationFrame);

            this.animationFrame = null;

        }

    },


    // =====================================
    // DESTROY PLAYER
    // =====================================

    destroyPlayer() {

        if (this.player) {

            this.player.destroy();

            this.player = null;

        }

    },

    // =====================================
    // creat platform
    // =====================================

    createPlatform(x, y, width, height, tag = "div") {
        const platform = document.createElement(tag);

        platform.className = `platform platform-${tag}`;
        platform.textContent = tag === "button" ? "⤒" : "";
        platform.setAttribute("aria-hidden", "true");
        if (tag === "button") platform.tabIndex = -1;

        platform.style.position = "absolute";
        platform.style.left = `${x}px`;
        platform.style.top = `${y}px`;
        platform.style.width = `${width}px`;
        platform.style.height = `${height}px`;

        this.objectsContainer.appendChild(platform);

        this.platforms.push({
            x,
            y,
            width,
            height,
            element: platform
        });
    },


    // =====================================
    // HUD
    // =====================================

    updateHUD() {

        document.getElementById("score").textContent =
            this.score;

        document.getElementById("fish-count").textContent =
            `${this.fish} / 5`;

        document.getElementById("lives").textContent =
            this.lives;

        document.getElementById("key-count").textContent =
            this.keys;

    },


    // =====================================
    // MESSAGE
    // =====================================

    showMessage(icon, message) {

        if (message === undefined) {
            message = icon;
            icon = "❄️";
        }

        clearTimeout(this.messageTimer);
        this.messageTimer = setTimeout(() => document.getElementById("game-message").classList.add("hidden"), 2000);

        const messageBox =
            document.getElementById("game-message");

        document.getElementById("message-icon")
            .textContent = icon;

        document.getElementById("message-text")
            .textContent = message;

        messageBox.classList.remove("hidden");

    }

};


// =========================================
// PUBLIC FUNCTIONS
// =========================================

export function startGame() {
    Game.start();
}

export function pauseGame() {
    Game.pause();
}

export function resumeGame() {
    Game.resume();
}

export function restartGame() {
    Game.restart();
}