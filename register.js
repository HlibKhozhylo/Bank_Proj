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

ConfirmBtn.addEventListener("click", () => {
    window.location.href = "index.html"
})

const FL_Input = document.getElementById("FL_Input");
const Password_Input = document.getElementById("Password_Input");
const Gmail_Input = document.getElementById("Gmail_Input");
const Code_Input = document.getElementById("Code_Input");

const PasswordToggleBtn = document.getElementById("PasswordToggleBtn");
const PasswordWrapper = document.getElementById("Password_Wrapper");

PasswordToggleBtn.addEventListener("click", () => {

    if (Password_Input.type === "password") {

        Password_Input.type = "text";
        PasswordWrapper.classList.add("show-password");
        PasswordToggleBtn.setAttribute("aria-label", "Приховати пароль");

    } 
    else {

        Password_Input.type = "password";
        PasswordWrapper.classList.remove("show-password");
        PasswordToggleBtn.setAttribute("aria-label", "Показати пароль");

    }

});

const inputs = [
    FL_Input,
    Password_Input,
    Gmail_Input,
    Code_Input
];

function checkInput() {
    inputs.forEach(input => {

        if (input.value.trim() === "") {
            input.classList.remove("filled");
            input.classList.add("empty");
        } 
        else {
            input.classList.remove("empty");
            input.classList.add("filled");
        }

    });
}
inputs.forEach(input => {
    input.addEventListener("input", checkInput);
});

checkInput();