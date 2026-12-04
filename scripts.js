console.log("JS 연결됨!");

const submit = document.querySelector("#submit");
const inp = document.querySelector("#inp-number");
const display = document.querySelector("#Number-Display");
const answer = Math.floor(Math.random() * 101);
const answerbtn = document.querySelector("#answer")
let tryed = 0;

submit.addEventListener("click", () => {
    console.log("눌렸다", inp.value, answer);
    const value = check(answer, Number(inp.value));
    tryed += 1;
    display.textContent = `${value}. You Tried ${tryed.toString()}.`;
});

answerbtn.addEventListener("click", () => {
    display.textContent = answer;
});

function check(answer, inp) {
    if(inp > answer) {
        return "Smaller!";
    }

    else if(inp < answer) {
        return "Bigger!";
    }

    else {
        return "Correct!!!";
    }


}