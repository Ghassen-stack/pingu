
export class Puzzles {
    constructor(container) {
        this.container = container;
        this.items = [];
        this.active = false;
        this.completed = false;
        this.overlay = null;
    }

    create(type, x, y, config) {
        const element = document.createElement("div");

        element.className = "puzzle-object";
        element.textContent = "❓";
        element.title = "Résoudre une énigme";

        element.style.left = `${x}px`;
        element.style.top = `${y}px`;

        this.container.appendChild(element);

        this.items.push({
            type,
            x,
            y,
            width: 40,
            height: 40,
            config,
            element,
            solved: false
        });
    }


update(player, game) {
    if (this.active || this.completed) return;

    for (const puzzle of this.items) {
        const touching =
            player.x < puzzle.x + puzzle.width &&
            player.x + player.width > puzzle.x &&
            player.y < puzzle.y + puzzle.height &&
            player.y + player.height > puzzle.y;

        if (!touching) {
            puzzle.dismissed = false;
            continue;
        }

        if (puzzle.solved || puzzle.dismissed) continue;

        this.open(puzzle, game);
        break;
    }
}


    open(puzzle, game) {
        this.active = true;
        game.pause();

        const overlay = document.createElement("div");
        overlay.className = "puzzle-overlay";

        const panel = document.createElement("section");
        panel.className = "puzzle-panel";

        const title = document.createElement("h2");
        title.textContent = puzzle.config.title;

        const question = document.createElement("p");
        question.textContent = puzzle.config.question;

        const feedback = document.createElement("p");
        feedback.className = "puzzle-feedback";

        panel.append(title, question);

        if (puzzle.type === "choice") {
            this.createChoicePuzzle(panel, puzzle, feedback);
        }

        if (puzzle.type === "form") {
            this.createFormPuzzle(panel, puzzle, feedback);
        }

        if (puzzle.type === "list") {
            this.createListPuzzle(panel, puzzle, feedback);
        }

        panel.appendChild(feedback);

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.textContent = "Fermer";
        closeButton.className = "puzzle-close";

        closeButton.addEventListener("click", () => {
            this.close();
            game.resume();
        });

        panel.appendChild(closeButton);
        overlay.appendChild(panel);
        document.body.appendChild(overlay);

        this.overlay = overlay;
        this.currentPuzzle = puzzle;
        this.currentGame = game;
    }

    createChoicePuzzle(panel, puzzle, feedback) {
        const list = document.createElement("ul");
        list.className = "puzzle-options";

        puzzle.config.options.forEach(option => {
            const item = document.createElement("li");

            const button = document.createElement("button");
            button.type = "button";
            button.textContent = option;

            button.addEventListener("click", () => {
                this.checkAnswer(
                    option,
                    puzzle,
                    feedback
                );
            });

            item.appendChild(button);
            list.appendChild(item);
        });

        panel.appendChild(list);
    }

    createFormPuzzle(panel, puzzle, feedback) {
        const form = document.createElement("form");
        form.className = "puzzle-form";

        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Votre réponse...";
        input.required = true;

        const submit = document.createElement("button");
        submit.type = "submit";
        submit.textContent = "Valider";

        form.append(input, submit);

        form.addEventListener("submit", event => {
            event.preventDefault();

            this.checkAnswer(
                input.value.trim(),
                puzzle,
                feedback
            );
        });

        panel.appendChild(form);
    }

    createListPuzzle(panel, puzzle, feedback) {
        const list = document.createElement("ul");
        list.className = "puzzle-list";

        puzzle.config.options.forEach(option => {
            const item = document.createElement("li");

            item.textContent = option;
            item.tabIndex = 0;
            item.setAttribute("role", "button");

            const selectOption = () => {
                this.checkAnswer(
                    option,
                    puzzle,
                    feedback
                );
            };

            item.addEventListener("click", selectOption);

            item.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectOption();
                }
            });

            list.appendChild(item);
        });

        panel.appendChild(list);
    }

    checkAnswer(value, puzzle, feedback) {
        const correct =
            String(value).trim().toLowerCase() ===
            String(puzzle.config.answer).trim().toLowerCase();

        if (!correct) {
            feedback.textContent = "❌ Mauvaise réponse. Réessaie !";
            feedback.className = "puzzle-feedback incorrect";
            return;
        }

        feedback.textContent = "✅ Bonne réponse ! Tu as gagné une clé.";
        feedback.className = "puzzle-feedback correct";

        puzzle.solved = true;
        puzzle.element.textContent = "✅";
        puzzle.element.classList.add("puzzle-solved");

        this.completed = true;

        this.currentGame.keys++;
        this.currentGame.updateHUD();

        this.currentGame.showMessage("Énigme réussie ! +1 clé");

        const closeButton = this.overlay.querySelector(".puzzle-close");
        closeButton.textContent = "Continuer";

        closeButton.onclick = () => {
            this.close();
            this.currentGame.resume();
        };
    }

    close() {
        if (this.currentPuzzle && !this.currentPuzzle.solved) {
            this.currentPuzzle.dismissed = true;
        }
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
        }

        this.active = false;
    }

    reset() {
        this.close();

        this.items.forEach(item => {
            item.element.remove();
        });

        this.items = [];
        this.completed = false;
        this.currentPuzzle = null;
        this.currentGame = null;
    }
}
