 let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {

    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (guess < 1 || guess > 100 || !Number.isInteger(guess)) {
        message.textContent = "أدخلي رقمًا من 1 إلى 100";
        return;
    }

    attempts++;

    document.getElementById("attempts").textContent = attempts;

    if (guess === randomNumber) {
        message.textContent = "🎉 مبروك! خمنتي الرقم الصحيح!";
    }
    else if (guess < randomNumber) {
        message.textContent = "الرقم أكبر! حاولي مرة ثانية";
    }
    else {
        message.textContent = "الرقم أصغر! حاولي مرة ثانية";
    }
}

function restartGame() {

    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("attempts").textContent = 0;
    document.getElementById("message").textContent = "ابدئي اللعب!";
    document.getElementById("guess").value = "";
}