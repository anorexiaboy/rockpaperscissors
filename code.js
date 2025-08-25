let randomHand;

function pickRock() {
    let playerChoice = "Rock";

    let opponentChoice;

    randomHand = Math.floor(Math.random() * 3) + 1;

    if(randomHand == 1) {
        opponentChoice = "Rock";
        document.getElementById("opponent-window").src='images/Rock.png';
    } else if(randomHand == 2) {
        opponentChoice = "Paper";
        document.getElementById("opponent-window").src='images/Paper.png';
    } else if(randomHand == 3) {
        opponentChoice = "Scissors";
        document.getElementById("opponent-window").src='images/Scissors.png';
    };

    if(playerChoice == opponentChoice) {
        document.getElementById("opponent-window").src='images/RockDraw.png';
    } else if(opponentChoice == "Paper") {
        document.getElementById("opponent-window").src='images/PaperLose.png';
    } else if(opponentChoice == "Scissors") {
        document.getElementById("opponent-window").src='images/ScissorsWin.png';
    }
    
}

function pickPaper() {
    let playerChoice = "Paper";

    let opponentChoice;

    randomHand = Math.floor(Math.random() * 3) + 1;

    if(randomHand == 1) {
        opponentChoice = "Rock";
        document.getElementById("opponent-window").src='images/Rock.png';
    } else if(randomHand == 2) {
        opponentChoice = "Paper"
        document.getElementById("opponent-window").src='images/Paper.png';
    } else if(randomHand == 3) {
        opponentChoice = "Scissors";
        document.getElementById("opponent-window").src='images/Scissors.png';
    };

    if(playerChoice == opponentChoice) {
        document.getElementById("opponent-window").src='images/PaperDraw.png';
    } else if(opponentChoice == "Scissors") {
        document.getElementById("opponent-window").src='images/ScissorsLose.png';
    } else if(opponentChoice == "Rock") {
        document.getElementById("opponent-window").src='images/RockWin.png';
    }
}

function pickScissors() {
    let playerChoice = "Scissors";

    let opponentChoice;

    randomHand = Math.floor(Math.random() * 3) + 1;

    if(randomHand == 1) {
        opponentChoice = "Rock";
        document.getElementById("opponent-window").src='images/Rock.png';
    } else if(randomHand == 2) {
        opponentChoice = "Paper";
        document.getElementById("opponent-window").src='images/Paper.png';
    } else if(randomHand == 3) {
        opponentChoice = "Scissors";
        document.getElementById("opponent-window").src='images/Scissors.png';
    };

    if(playerChoice == opponentChoice) {
        document.getElementById("opponent-window").src='images/ScissorsDraw.png';
    } else if(opponentChoice == "Rock") {
        document.getElementById("opponent-window").src='images/RockLose.png';
    } else if(opponentChoice == "Paper") {
        document.getElementById("opponent-window").src='images/PaperWin.png';
    }


}

function answerYes() {
    let playerHands = document.querySelectorAll(".image-player-buttons");

    playerHands.forEach(function(button) {
        button.classList.add("visibility");
    })

    let playerAnswer = document.querySelectorAll(".choise-btn");

    playerAnswer.forEach(function(button) {
        button.style.display = "none";
    })

    let hideGameName = document.getElementById("gameName");
    hideGameName.classList.toggle("animation");

    document.getElementById("opponent-window").src='images/Opponent2.png';    
}

function jumpscare() {
    let header = document.querySelector("header")
    let main = document.querySelector("main")
    let footer = document.querySelector("footer")

    header.style.display = "none";
    main.style.display = "none";
    footer.style.display = "none";

    let videoScreamer = document.getElementById("screamer");

    videoScreamer.style.display = "block";

    setTimeout(replaceWebsite, 2200);

    videoScreamer.play();
}

function replaceWebsite() {
    window.location.replace("https://google.com/")
}

window.replaceWebsite = replaceWebsite;
window.jumpscare = jumpscare;
window.answerYes = answerYes;
window.pickRock = pickRock;
window.pickPaper = pickPaper;
window.pickScissors = pickScissors;