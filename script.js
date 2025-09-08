const KEY = "rememberedEmail";

const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const rememberMe = document.getElementById("rememberMe");
const msg = document.getElementById("message");
const clearBtn = document.getElementById("clearBtn");

document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem(KEY);
    if (saved) {
        emailInput.value = saved;
        rememberMe.checked = true;
        msg.textContent = `Welcome back, ${saved}!`;
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (rememberMe.checked) {
        localStorage.setItem(KEY, email);
        msg.textContent = `Welcome back, ${email}!`;
    } else {
        localStorage.removeItem(KEY);
        msg.textContent = "";
    }

});

clearBtn.addEventListener("click", () => {
    localStorage.removeItem(KEY);
    rememberMe.checked = false;
    msg.textContent = "";
});