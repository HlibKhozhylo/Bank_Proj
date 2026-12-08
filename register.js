const FirstPart = document.getElementById("FirstPart")
const FirstNextBtn = document.getElementById("FirstNextBtn");

const SecondPart = document.getElementById("SecondPart")
const SecondNextBtn = document.getElementById("SecondNextBtn");
const BackBtn1 = document.getElementById("BackBtn1");

const ThirdPart = document.getElementById("ThirdPart")
const ConfirmBtn = document.getElementById("ConfirmBtn");
const BackBtn2 = document.getElementById("BackBtn2");

const step1 = document.querySelector(".step");
const step2 = document.querySelector(".step2");
const step3 = document.querySelector(".step3");

function stepColor(currentStep) {
    const steps = [step1, step2, step3];

    steps.forEach((step, index) => {
        // Прибираємо всі попередні стани
        step.classList.remove("active1", "active2", "active3", "completed");

        // Позначаємо пройдені етапи
        if (index < currentStep - 1) {
            step.classList.add("completed");
        }

        // Позначаємо поточний етап
        if (index === currentStep - 1) {
            step.classList.add(`active${currentStep}`);
        }
    });
}

FirstNextBtn.addEventListener("click", () => {
    FirstPart.classList.remove("block");
    FirstPart.classList.add("hidden");
    SecondPart.classList.add("block");

    stepColor(2);
});

SecondNextBtn.addEventListener("click", () => {
    FirstPart.classList.remove("block");
    FirstPart.classList.add("hidden");
    SecondPart.classList.remove("block");
    SecondPart.classList.add("hidden");
    ThirdPart.classList.add("block");

    stepColor(3);
});
BackBtn1.addEventListener("click", () => {
    FirstPart.classList.add("block");
    SecondPart.classList.remove("block");
    SecondPart.classList.add("hidden");

    stepColor(1);
});

BackBtn2.addEventListener("click", () => {
    FirstPart.classList.remove("block");
    FirstPart.classList.add("hidden");
    SecondPart.classList.add("block");
    ThirdPart.classList.remove("block");
    ThirdPart.classList.add("hidden");

    stepColor(2);
});