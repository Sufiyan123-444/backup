let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorePara = document.querySelector("#user-score");
const compscorePara = document.querySelector("#computer-score");

const gencompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};
const drawGame = () => {
    console.log("game was draw.");
     msg.innerText = "Game was draw. Play again";
     msg.style.backgroundColor = "#081b31";
};

const showWinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
         userchoice++;   
         userscorePara.innerText = userscore;
        // console.log("you win!");
        msg.innerText = `You win!  Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    } else {
         compchoice++;   
         compscorePara.innerText = computerscore;
        // console.log("you loss!");
        msg.innerText = `You lost. ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";

    }
}

const playGame = (userchoice) => {
   
    const compchoice = gencompchoice();
   
    if (userchoice === compchoice) {
        drawGame();

    } else {
        let userwin = true;
        if (userchoice === "rock") {
            //scissors, paper
            userchoice = compchoice === "paper" ? false : true;

        } else if (userchoice === "paper") {
            //rock,scissors
            userwin = compchoice === "scissors" ? false : true;

        } else {
            //rock , paper
            userwin = compchoice === "rock" ? false : true;
        }
        showWinner(userwin, userchoice, compchoice);

    }

};


choices.forEach((choice) => {

    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice)

    });

});