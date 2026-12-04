
import { startGame, restartGame, pauseGame, resumeGame } from "./game.js";

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // DOM ELEMENTS
    // ===============================

    const welcomeScreen = document.getElementById("welcome-screen");
    const gameScreen = document.getElementById("game-screen");

    const startButton = document.getElementById("start-button");
    const instructionsButton = document.getElementById("instructions-button");

    const pauseButton = document.getElementById("pause-button");
    const resumeButton = document.getElementById("resume-button");
    const restartButton = document.getElementById("restart-button");

    const retryButton = document.getElementById("retry-button");

    const instructionsModal = document.getElementById("instructions-modal");
    const pauseModal = document.getElementById("pause-modal");

    // ===============================
    // MODAL FUNCTIONS
    // ===============================

    function openModal(modal) {
        modal.classList.remove("hidden");
    }

    function closeModal(modal) {
        modal.classList.add("hidden");
    }

    // ===============================
    // START GAME
    // ===============================

    startButton.addEventListener("click", () => {

        welcomeScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");

        closeModal(pauseModal);

        startGame();

    });

    // ===============================
    // INSTRUCTIONS
    // ===============================

    instructionsButton.addEventListener("click", () => {
        openModal(instructionsModal);
    });

    document.querySelectorAll("[data-close]").forEach(button => {

        button.addEventListener("click", () => {

            const modalId = button.dataset.close;

            const modal = document.getElementById(modalId);

            closeModal(modal);

        });

    });

    // ===============================
    // PAUSE
    // ===============================

    pauseButton.addEventListener("click", () => {

        pauseGame();

        openModal(pauseModal);

    });

    // ===============================
    // RESUME
    // ===============================

    resumeButton.addEventListener("click", () => {

        closeModal(pauseModal);

        resumeGame();

    });

    // ===============================
    // RESTART
    // ===============================

    restartButton.addEventListener("click", () => {

        closeModal(pauseModal);

        restartGame();

    });

    document.getElementById("next-level-button").addEventListener("click", () => {
        document.getElementById("victory-modal").classList.add("hidden");
        restartGame();
    });

    retryButton.addEventListener("click", () => {

        document.getElementById("gameover-modal")
            .classList.add("hidden");

        restartGame();

    });

});
