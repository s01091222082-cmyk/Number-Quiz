const radios = document.querySelectorAll('input[name="rsp"]');
const display = document.querySelector("#display");
const submitbtn = document.querySelector("#submit");
const info = document.querySelector("#info")

/** 숫자 가위바위보 표
 * 1 = 가위
 * 2 = 바위
 * 3 = 보
 */

function check(Computer, Player) {
    // 1. if문 바깥에 let으로 먼저 선언해야 아래에서도 쓸 수 있음
    let Player_choice = 0;

    if (Player === "rock") {
        Player_choice = 2;
    } else if (Player === "paper") {
        Player_choice = 3;
    } else {
        Player_choice = 1;
    }

    // 2. let으로 승자 변수 선언
    let who_win = "";

    // 3. Player 대신 숫자로 변환된 Player_choice로 비교
    if (Player_choice === Computer) {
        who_win = "무승부";
    } else if (
        (Player_choice === 1 && Computer === 3) || // 가위(1) vs 보(3)
        (Player_choice === 2 && Computer === 1) || // 바위(2) vs 가위(1)
        (Player_choice === 3 && Computer === 2)    // 보(3) vs 바위(2)
    ) {
        who_win = "Player";
    } else {
        who_win = "Computer";
    }

    return who_win;
}

submitbtn.addEventListener("click", () => {
    const checkedRadio = document.querySelector('input[name="rsp"]:checked');
    console.log("check" + checkedRadio.value)
    if (!checkedRadio) {
        display.textContent = "No Computer's Choice (There was a no choice!)";
        return;
    }

    const Computer = Math.floor(Math.random() * 3) + 1;
    // 4. checkedRadio 자체가 아니라 .value 값을 전달
    const value = check(Computer, checkedRadio.value);
    display.textContent = `${value} is win.`;
    info.textContent = `com = ${Computer}, player = ${checkedRadio.value}`
});
