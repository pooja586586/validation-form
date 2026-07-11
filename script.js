const form = document.getElementById("signupform");
const successMsg = document.getElementById("successMsg");

const fields = {
    name: {
        input: document.querySelector("#name"),
        error: document.querySelector("#name-error"),
        validate: (value) => {
            const name = value.trim();

            if (name.length < 3) {
                return "Username must be at least 3 characters long";
            }

            if (name.length > 5) {
                return "Username must not exceed 5 characters";
            }

            return "";
        }
    },

    email: {
        input: document.querySelector("#email"),
        error: document.querySelector("#email-error"),
        validate: (value) => {
            const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            return pattern.test(value.trim())
                ? ""
                : "Enter a valid email";
        }
    },

    password: {
        input: document.querySelector("#password"),
        error: document.querySelector("#password-error"),
        validate: (value) => {
            const pattern = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

            return pattern.test(value)
                ? ""
                : "Password must be at least 6 characters and contain one special character";
        }
    },

    confirmPassword: {
        input: document.querySelector("#confirm-password"),
        error: document.querySelector("#confirm-password-error"),
        validate: (value) =>
            value === fields.password.input.value
                ? ""
                : "Passwords do not match"
    }
};

function validateField(key) {
    const field = fields[key];

    const message = field.validate(field.input.value);

    field.error.textContent = message;

    field.input.classList.remove("valid", "invalid");
    field.input.classList.add(message ? "invalid" : "valid");

    return message === "";
}

Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("input", () => {
        validateField(key);
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const result = Object.keys(fields).map((key) => validateField(key));
    const allValid = result.every((item) => item);

    if (allValid) {
        successMsg.style.display = "block";

        form.reset();

        Object.values(fields).forEach((field) => {
            field.input.classList.remove("valid", "invalid");
        });

        setTimeout(() => {
            successMsg.style.display = "none";
        }, 3000);
    } else {
        successMsg.style.display = "none";
    }
});