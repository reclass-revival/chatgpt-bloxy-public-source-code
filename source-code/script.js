
"use strict";

// BLOXY API CONFIGURATION
const API_BASE = "https://bloxy-backend.dockhosting.cloud";

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");

const message = document.getElementById("message");

const navLogin = document.getElementById("navLogin");
const navSignup = document.getElementById("navSignup");

const openSignup = document.getElementById("openSignup");
const openLogin = document.getElementById("openLogin");

const signupPassword =
    document.getElementById("signupPassword");

const confirmPassword =
    document.getElementById("confirmPassword");

// NAVIGATION

function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}

function showLogin() {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    pageTitle.textContent = "Welcome to BLOXY";
    pageSubtitle.textContent =
        "Discover millions of experiences.";

    navLogin.classList.add("active");
    navSignup.classList.remove("active");

    clearMessage();
}

function showSignup() {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    pageTitle.textContent = "Create your account";
    pageSubtitle.textContent =
        "Join the BLOXY community.";

    navSignup.classList.add("active");
    navLogin.classList.remove("active");

    clearMessage();
}

navLogin.addEventListener("click", showLogin);
openLogin.addEventListener("click", showLogin);

navSignup.addEventListener("click", showSignup);
openSignup.addEventListener("click", showSignup);

// PASSWORD CONFIRMATION

function validatePasswordMatch() {
    if (signupPassword.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity(
            "Passwords do not match."
        );
    } else {
        confirmPassword.setCustomValidity("");
    }
}

signupPassword.addEventListener(
    "input",
    validatePasswordMatch
);

confirmPassword.addEventListener(
    "input",
    validatePasswordMatch
);

// API REQUEST

async function apiRequest(endpoint, data) {
    const response = await fetch(API_BASE + endpoint, {
        method: "POST",

        credentials: "include",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)
    });

    let result;

    try {
        result = await response.json();
    } catch {
        throw new Error("Invalid server response.");
    }

    if (!response.ok) {
        throw new Error(
            result.message || "Request failed."
        );
    }

    return result;
}

// LOGIN

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    if (!loginForm.reportValidity()) return;

    const button = loginForm.querySelector(
        ".primary-button"
    );

    button.disabled = true;
    button.textContent = "Logging in...";

    try {
        const result = await apiRequest(
            "/api/auth/login",
            {
                email: document.getElementById(
                    "loginEmail"
                ).value.trim(),

                password: document.getElementById(
                    "loginPassword"
                ).value
            }
        );

        showMessage(
            result.message || "Login successful!",
            "success"
        );

        loginForm.reset();

        // Authentication should use a secure
        // HttpOnly session cookie from the backend.

    } catch (error) {
        showMessage(error.message, "error");
    } finally {
        button.disabled = false;
        button.textContent = "Log In";
    }
});

// SIGN UP

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    validatePasswordMatch();

    if (!signupForm.reportValidity()) return;

    const button = signupForm.querySelector(
        ".primary-button"
    );

    button.disabled = true;
    button.textContent = "Creating account...";

    try {
        const result = await apiRequest(
            "/api/auth/register",
            {
                username: document.getElementById(
                    "signupUsername"
                ).value.trim(),

                email: document.getElementById(
                    "signupEmail"
                ).value.trim(),

                password: signupPassword.value
            }
        );

        showMessage(
            result.message || "Account created successfully!",
            "success"
        );

        signupForm.reset();

    } catch (error) {
        showMessage(error.message, "error");
    } finally {
        button.disabled = false;
        button.textContent = "Create Account";
    }
});

// INITIAL STATE

showLogin();
