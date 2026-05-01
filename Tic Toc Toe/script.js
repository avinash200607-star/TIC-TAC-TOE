let boxes = document.querySelectorAll(".box1");
let reBtn = document.querySelector("#reset-game");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#new-game");
let turnO = true;
let count = 0;
let gameActive = true;

const turnText = document.querySelector("#turn-text");
const playerO = document.querySelector("#player-o");
const playerX = document.querySelector("#player-x");

let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const updateTurnIndicator = () => {
    if (turnO) {
        turnText.innerText = "Player O's Turn";
        playerO.classList.add("active");
        playerX.classList.remove("active");
    } else {
        turnText.innerText = "Player X's Turn";
        playerX.classList.add("active");
        playerO.classList.remove("active");
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (gameActive && !box.disabled) {
            count++;
            const player = turnO ? "O" : "X";
            box.innerText = player;
            box.setAttribute("data-player", player);
            box.disabled = true;

            if (checkWinner()) {
                gameActive = false;
                showWinner(player);
            } else if (count === 9) {
                gameActive = false;
                msg.innerText = "🤝 Game Draw! Well Played!";
                msgContainer.classList.remove("hide");
            } else {
                turnO = !turnO;
                updateTurnIndicator();
            }
        }
    });
});

const disableBtn = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBtn = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.removeAttribute("data-player");
    }
};

const showWinner = (winner) => {
    const emoji = winner === "O" ? "🎉" : "🎊";
    msg.innerText = `${emoji} Player ${winner} Wins! ${emoji}`;
    msgContainer.classList.remove("hide");
    disableBtn();
};

const checkWinner = () => {
    for (let patterns of winPatterns) {
        let pos1Val = boxes[patterns[0]].innerText;
        let pos2Val = boxes[patterns[1]].innerText;
        let pos3Val = boxes[patterns[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                return true;
            }
        }
    }
    return false;
};

const resetGame = () => {
    turnO = true;
    count = 0;
    gameActive = true;
    enableBtn();
    msgContainer.classList.add("hide");
    updateTurnIndicator();
};

newBtn.addEventListener("click", resetGame);
reBtn.addEventListener("click", resetGame);

// Initialize turn indicator
updateTurnIndicator();