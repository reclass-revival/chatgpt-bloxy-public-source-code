
:root {
    --blue: #2878d0;
    --blue-dark: #185ca8;
    --background: #f1f4f8;
    --white: #ffffff;
    --text: #252b35;
    --muted: #788493;
    --border: #dce2e9;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: var(--background);
    color: var(--text);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

/* NAVIGATION */

.navbar {
    height: 66px;
    background: var(--white);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 7%;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.logo {
    color: var(--blue);
    font-size: 30px;
    font-weight: 900;
    text-decoration: none;
    letter-spacing: -1.5px;
}

.nav-actions {
    display: flex;
    gap: 10px;
}

.nav-button {
    border: 0;
    background: transparent;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 700;
    color: #647184;
    cursor: pointer;
    border-radius: 6px;
}

.nav-button.active {
    background: #e8f1fc;
    color: var(--blue);
}

/* MAIN */

.main-container {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 45px 16px;
}

.auth-card {
    width: 100%;
    max-width: 430px;
    background: var(--white);
    border-radius: 12px;
    padding: 35px;
    box-shadow: 0 5px 25px rgba(30, 50, 80, 0.08);
}

.brand-section {
    text-align: center;
    margin-bottom: 30px;
}

.brand-section h1 {
    font-size: 27px;
    font-weight: 800;
    margin-bottom: 9px;
}

.brand-section p {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.5;
}

/* FORMS */

.auth-form {
    display: flex;
    flex-direction: column;
    gap: 17px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.form-group label {
    font-size: 13px;
    font-weight: 700;
}

.form-group input {
    width: 100%;
    height: 46px;
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 0 13px;
    font-size: 14px;
    outline: none;
    background: #fff;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus {
    border-color: var(--blue);
    box-shadow: 0 0 0 3px rgba(40,120,208,0.12);
}

.form-group input::placeholder {
    color: #a4acb7;
}

/* BUTTONS */

.primary-button {
    height: 48px;
    background: var(--blue);
    border: none;
    border-radius: 7px;
    color: white;
    font-size: 15px;
    font-weight: 800;
    cursor: pointer;
    transition: background 0.2s;
    margin-top: 5px;
}

.primary-button:hover {
    background: var(--blue-dark);
}

.primary-button:disabled {
    opacity: 0.65;
    cursor: wait;
}

.switch-text {
    text-align: center;
    font-size: 13px;
    color: var(--muted);
    margin-top: 5px;
}

.text-button {
    color: var(--blue);
    font-weight: 700;
    border: none;
    background: none;
    cursor: pointer;
    font-size: 13px;
}

/* MESSAGES */

.message {
    display: none;
    padding: 12px;
    margin-top: 18px;
    border-radius: 7px;
    font-size: 13px;
    text-align: center;
    line-height: 1.5;
}

.message.success {
    display: block;
    background: #e8f7ed;
    color: #24733b;
}

.message.error {
    display: block;
    background: #fff0f0;
    color: #b52c2c;
}

.hidden {
    display: none !important;
}

/* FOOTER */

.card-footer {
    border-top: 1px solid #edf0f4;
    margin-top: 25px;
    padding-top: 18px;
    color: var(--muted);
    font-size: 11px;
    text-align: center;
    line-height: 1.6;
}

.card-footer a {
    color: var(--blue);
    text-decoration: none;
    font-weight: 700;
}

.footer {
    padding: 22px;
    text-align: center;
    color: var(--muted);
    font-size: 11px;
    line-height: 1.8;
}

/* MOBILE */

@media (max-width: 480px) {
    .navbar {
        height: 60px;
        padding: 0 17px;
    }

    .logo {
        font-size: 26px;
    }

    .nav-button {
        padding: 9px 11px;
        font-size: 12px;
    }

    .main-container {
        padding: 25px 14px;
        align-items: flex-start;
    }

    .auth-card {
        padding: 25px 20px;
        border-radius: 10px;
    }

    .brand-section h1 {
        font-size: 24px;
    }
}