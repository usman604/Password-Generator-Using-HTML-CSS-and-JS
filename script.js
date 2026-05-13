const passwordEle = document.getElementById("password");
const copyEle = document.querySelector(".copy-icon");
const rangeEle = document.getElementById("password-length");
const uppercaseEle = document.getElementById("uppercase");
const lowercaseEle = document.getElementById("lowercase");
const numberEle = document.getElementById("numbers");
const symbolsEle = document.getElementById("symbols");
const generateBtn = document.getElementById("generate-btn");
const strengthEle = document.getElementById("strength");
const strengthBar = document.getElementById("strenth-line");

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;':\",./<>?";

generateBtn.addEventListener("click", generatePassword);
copyEle.addEventListener("click", copytoClipboard);

function getRandomCharacter(characters) {
    return characters[Math.floor(Math.random() * characters.length)];
}

function shuffleArray(array) {
    for (let index = array.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));

        [array[index], array[randomIndex]] = [array[randomIndex], array[index]];
    }

    return array;
}

function generatePassword() {
    const isUpperChecked = uppercaseEle.checked;
    const isLowerChecked = lowercaseEle.checked;
    const isNumberChecked = numberEle.checked;
    const isSymbolChecked = symbolsEle.checked;

    const passwordLength = parseInt(rangeEle.value);

    let selectedCharacters = "";
    let password = [];

    if (isUpperChecked) {
        selectedCharacters += uppercase;
        password.push(getRandomCharacter(uppercase));
    }

    if (isLowerChecked) {
        selectedCharacters += lowercase;
        password.push(getRandomCharacter(lowercase));
    }

    if (isNumberChecked) {
        selectedCharacters += numbers;
        password.push(getRandomCharacter(numbers));
    }

    if (isSymbolChecked) {
        selectedCharacters += symbols;
        password.push(getRandomCharacter(symbols));
    }

    if (!selectedCharacters) {
        alert("Please select at least one password configuration");
        return;
    }

    if (password.length > passwordLength) {
        alert("Password length is too short for selected options");
        return;
    }

    const remainingCharacters = passwordLength - password.length;

    for (let index = 0; index < remainingCharacters; index++) {
        password.push(getRandomCharacter(selectedCharacters));
    }

    shuffleArray(password);

    passwordEle.innerText = password.join("");

    updateStrength(
        passwordLength,
        isUpperChecked,
        isLowerChecked,
        isNumberChecked,
        isSymbolChecked
    );
}

async function copytoClipboard(e) {
    const element = e.target;

    if (!passwordEle.textContent) {
        alert("Generate password first");
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordEle.textContent);

        element.className = "fa-solid fa-check";
        element.style.color = "green";

        setTimeout(() => {
            element.className = "fa-regular fa-copy";
            element.style.color = "";
        }, 1500);

    } catch (err) {
        console.error("Failed to copy text: ", err);
    }
}

function updateStrength(length, isUpperChecked, isLowerChecked, isNumberChecked, isSymbolChecked) {

    let strengthRange = 0;

    strengthRange += length >= 12 ? 30 : length >= 8 ? 20 : 10;

    strengthRange += isUpperChecked ? 15 : 0;
    strengthRange += isLowerChecked ? 15 : 0;
    strengthRange += isNumberChecked ? 20 : 0;
    strengthRange += isSymbolChecked ? 20 : 0;

    if (strengthRange <= 40) {
        strengthBar.style.backgroundColor = "red";
        strengthEle.innerText = "Weak";

    } else if (strengthRange < 80) {
        strengthBar.style.backgroundColor = "yellow";
        strengthEle.innerText = "Medium";

    } else {
        strengthBar.style.backgroundColor = "green";
        strengthEle.innerText = "Strong";
    }

    strengthBar.style.width = `${strengthRange}%`;
}

generatePassword();