
let currentProfile = localStorage.getItem("profileId") || "Профіль №1";


const amountEl = document.getElementById("amount");
const addInput = document.getElementById("addInput");
const withdrawInput = document.getElementById("withdrawInput");
const addBtn = document.getElementById("addBtn");
const withdrawBtn = document.getElementById("withdrawBtn");
const spendBtn = document.getElementById("spendBtn");
const changeBtn = document.getElementById("changeBtn");
const dropdownMenu = document.getElementById("dropdownMenu");
const userName = document.getElementById("userName");
const profileId = document.getElementById("profileId");
const avatar = document.querySelector(".avatar");
const savedName = localStorage.getItem("profileName");
const savedId = localStorage.getItem("profileId");
const savedImg = localStorage.getItem("profileImg");
const historyList = document.getElementById("historyList");
let history = JSON.parse(
    localStorage.getItem("history_" + currentProfile)
) || [];

const clearBtn = document.getElementById("clearBtn");
const yesBtn = document.getElementById("confirm-yes");
const noBtn = document.getElementById("confirm-no");
const modal = document.getElementById("confirm-modal");
renderHistory();
updateClearButton();

function updateClearButton() {
    if(history.length === 0) {
        clearBtn.style.display = "none";
    } else {
        clearBtn.style.display = "block";
    }
}

yesBtn.addEventListener("click", () => {
    history = [];
    localStorage.setItem(
    "history_" + currentProfile,
    JSON.stringify(history)
    );
    renderHistory();
    updateClearButton();


  modal.classList.remove("show");

  showToast("🧹 Історію очищено", "error");
});

noBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});

clearBtn.addEventListener("click", () => {
    modal.classList.add("show");
})

function renderHistory() {
    const historyList = document.getElementById("historyList");
    historyList.innerHTML = "";

    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        historyList.appendChild(li);
    });
}

function addToHistory(text) {
    history.unshift(text);
    localStorage.setItem(
    "history_" + currentProfile,
    JSON.stringify(history)
);
    renderHistory();
    updateClearButton();
}
renderHistory();
updateClearButton();

changeBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("show");
});


if (savedName && savedId && savedImg) {
    userName.textContent = savedName;
    profileId.textContent = savedId;
    avatar.src = savedImg;

    currentProfile = savedId;

    balance = Number(
        localStorage.getItem("balance_" + currentProfile)
    ) || 0;

    amountEl.textContent = balance;
}

dropdownMenu.addEventListener("click", (e) => {
    const item = e.target.closest("p");

    if (item) {
        
        const name = item.dataset.name;
        const id = item.dataset.id;
        const img = item.dataset.img;

        userName.textContent = name;
        profileId.textContent = id;
        avatar.src = img;
        // 1. Оновлюємо ID профілю в пам'яті
        localStorage.setItem("profileName", name);
localStorage.setItem("profileId", id);
localStorage.setItem("profileImg", img);

loadProfile(id);
        // 3. Малюємо цей баланс на екрані
        amountEl.textContent = balance;
        // 4. Оновлюємо кнопку витрат (може у нового юзера мало грошей)
        updateSpendButton();
        currentProfile = id;

history = JSON.parse(
    localStorage.getItem("history_" + currentProfile)
) || [];

renderHistory();
        localStorage.setItem("profileImg", img);

        highlightActiveProfile(name); // 👈 тепер викличеться

        dropdownMenu.classList.toggle("show");
    }
});


function highlightActiveProfile(name) {
    console.log("ACTIVE:", name); // 👈

    const items = dropdownMenu.querySelectorAll("p");

    items.forEach(item => {
        console.log("ITEM:", item.dataset.name); // 👈

        if (item.dataset.name === name) {
            item.classList.add("active-profile");
        } else {
            item.classList.remove("active-profile");
        }
    });
}

function updateSpendButton() {
    if (balance >= 500) {
        spendBtn.classList.remove("locked");
        spendBtn.classList.add("active");
    } else {
        spendBtn.classList.remove("active");
        spendBtn.classList.add("locked");
    }
}
function showToast(message, color = "#333") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.background = color;
    toast.classList.add("show");

    // Сховати через 3 секунди
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Використання в твоїй кнопці:
spendBtn.addEventListener("click", () => {
    if (balance < 500) {
        showToast("⚠️ Потрібно мінімум 500 грн", "#e74c3c"); // Червоний
        return;
    }
    showToast("💸 Витрати відкриті!", "#2ecc71"); // Зелений
});

updateSpendButton();

function loadProfile(profileIdValue) {
    currentProfile = profileIdValue;

    balance = Number(
        localStorage.getItem("balance_" + currentProfile)
    ) || 0;

    history = JSON.parse(
        localStorage.getItem("history_" + currentProfile)
    ) || [];

    amountEl.textContent = balance;

    renderHistory();
    updateClearButton();
    updateSpendButton();
}
// Оновлюємо баланс на екрані при завантаженні
amountEl.textContent = balance;

// --- ФУНКЦІЇ ЛОГІКИ ---

function deposit() {
    const value = Number(addInput.value);
    if (value < 20 || isNaN(value)) {
        alert("Введи нормальну суму");
        return;
    }
        if (value >100000 || isNaN(value)) {
        alert("Сума занадто велика");
        return;
    }
    balance += value;
    saveAndRefresh();
    addInput.value = "";
    addToHistory(`+${value} грн`);
    updateSpendButton();

}
const infoAddBtn = document.getElementById("InfoAddBtn");
const dropdownMenuInfoAdd = document.getElementById("dropdownMenuInfoAdd");
const dropdownInfo = document.querySelector(".dropdownInfo");

infoAddBtn.addEventListener("click", () => {
    dropdownMenuInfoAdd.classList.toggle("show");
});
document.addEventListener("click", (event) => {
    if (!dropdownInfo.contains(event.target)) {
        dropdownMenuInfoAdd.classList.remove("show");
    }
});

const infoWithdrawBtn = document.getElementById("InfoWithdrawBtn");
const dropdownMenuInfoWithdraw = document.getElementById("dropdownMenuInfoWithdraw");
infoWithdrawBtn.addEventListener("click", () => {
    dropdownMenuInfoWithdraw.classList.toggle("show");
});
document.addEventListener("click", (event) => {
    if (!dropdownInfo.contains(event.target)) {
        dropdownMenuInfoWithdraw.classList.remove("show");
    }
});



function withdraw() {
    const value = Number(withdrawInput.value);
    if (value < 20 || isNaN(value)) {
        alert("Введи нормальну суму");
        return;
    }
        if (value > 50000 || isNaN(value)) {
        alert("Введи нормальну суму");
        return;
    }
    if (value > balance) {
        alert("Недостатньо коштів");
        return;
    }
    balance -= value;
    saveAndRefresh();
    withdrawInput.value = "";
    addToHistory(`-${value} грн`);
    updateSpendButton();

}

//ШВИДКІ ДІЇ
const quickWithdrawBtn = document.getElementById("quickWithdrawBtn");
const dropdownBtns = document.getElementById("dropdownBtns");
const quickDropdown = document.getElementById("quickDropdown");
quickWithdrawBtn.addEventListener("click", () => {
    dropdownBtns.classList.toggle("show");
});
document.addEventListener("click", (event) => {
    if (!quickDropdown.contains(event.target)) {
        dropdownBtns.classList.remove("show");
    }
});

const AllBtn = document.getElementById("AllBtn");
const HalfBtn = document.getElementById("HalfBtn");
const QuarterBtn = document.getElementById("QuarterBtn");

// Спільна функція для швидкого зняття за відсотком
function quickWithdraw(percent) {
    // Вираховуємо суму та округлюємо до цілого числа, щоб уникнути дробів
    const amount = Math.floor(balance * percent);

    if (amount < 20) {
        alert("Мінімальна сума зняття — 20 грн");
        return;
    }
    if (amount > 50000) {
        alert("Максимальна сума зняття — 50 000 грн");
        return;
    }

    balance -= amount;

    saveAndRefresh();
    addToHistory(`-${amount} грн`);
    updateSpendButton();
    
    dropdownBtns.classList.remove("show");
}

// Підключаємо кнопки
AllBtn.addEventListener("click", () => quickWithdraw(1));      // 100%
HalfBtn.addEventListener("click", () => quickWithdraw(0.5));   // 50%
QuarterBtn.addEventListener("click", () => quickWithdraw(0.25)); // 25%


const Btn01 = document.getElementById("Btn01");
const Btn1 = document.getElementById("Btn1");
const Btn10 = document.getElementById("Btn10");
const Btn100 = document.getElementById("Btn100");


// Швидке поповнення рахунку
function quickAdd(value) {

    if (value < 20 || value > 100000) {
        alert("Сума поповнення має бути від 20 до 100 000 грн");
        return;
    }

    balance += value;

    saveAndRefresh();
    addToHistory(`+${value} грн`);
    updateSpendButton();

    dropdownBtns.classList.remove("show");
}

// Підключаємо кнопки
// Підключаємо кнопки швидкого поповнення
Btn01.addEventListener("click", () => quickAdd(100));
Btn1.addEventListener("click", () => quickAdd(1000));
Btn10.addEventListener("click", () => quickAdd(10000));
Btn100.addEventListener("click", () => quickAdd(100000));


function saveAndRefresh() {
    localStorage.setItem(
        "balance_" + currentProfile,
        balance
    );

    amountEl.textContent = balance;
}


// --- ОБРОБНИКИ ПОДІЙ ---

// Кліки по кнопках
addBtn.addEventListener("click", deposit);
withdrawBtn.addEventListener("click", withdraw);

// Натискання Enter в полях введення
addInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") deposit();
});

withdrawInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") withdraw();
});

const RegBtn = document.getElementById("RegBtn");
RegBtn.addEventListener("click", () => {
    window.location.href = "register.html"
})