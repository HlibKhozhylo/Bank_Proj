const FirstPart = document.getElementById("FirstPart")
const FirstNextBtn = document.getElementById("FirstNextBtn");

const SecondPart = document.getElementById("SecondPart")
const SecondNextBtn = document.getElementById("SecondNextBtn");
const BackBtn1 = document.getElementById("BackBtn1");

const ThirdPart = document.getElementById("ThirdPart")
const ConfirmBtn = document.getElementById("ConfirmBtn");
const BackBtn2 = document.getElementById("BackBtn2");

FirstNextBtn.addEventListener("click", () => {
    FirstPart.classList.remove("block");
    FirstPart.classList.add("hidden");
    SecondPart.classList.add("block");
});

SecondNextBtn.addEventListener("click", () => {
    FirstPart.classList.remove("block");
    FirstPart.classList.add("hidden");
    SecondPart.classList.remove("block");
    SecondPart.classList.add("hidden");
    ThirdPart.classList.add("block");
});
BackBtn1.addEventListener("click", () => {
    FirstPart.classList.add("block");
    SecondPart.classList.remove("block");
    SecondPart.classList.add("hidden");
});

BackBtn2.addEventListener("click", () => {
    FirstPart.classList.remove("block");
    FirstPart.classList.add("hidden");
    SecondPart.classList.add("block");
    ThirdPart.classList.remove("block");
    ThirdPart.classList.add("hidden");
});



const step_active1 = document.getElementById("step active1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

//function stepColor() {
    //if{
    //    FirstPart.classList = ("hidden");
  //  }
//}