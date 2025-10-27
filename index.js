// 9_password_generator script

const lowercase = "abcdefghijklmnopqrstuvwxyz".split("");
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const numbers = "0123456789".split("");
const symbols = "!@#$%^&*()_+[]{}|;:,.<>?".split("");

let hasLowercase = true;
let hasUppercase = true;
let hasNumber = true;
let hasSymbol = true;

function getFinalArray() {
  let chars = [];

  if (hasLowercase) {
    chars = chars.concat(lowercase);
  }

  if (hasUppercase) {
    chars = chars.concat(uppercase);
  }

  if (hasNumber) {
    chars = chars.concat(numbers);
  }

  if (hasSymbol) {
    chars = chars.concat(symbols);
  }

  return chars;
}

let length = 15;

function generatePassword() {
  const chars = getFinalArray();
  let password = "";
  for (let i = 0; i < length; i++) {
    randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}

let generatePasswordBtn = document.getElementById("gp-btn-el");
let passwordElements = document.querySelectorAll(".pass");

generatePasswordBtn.addEventListener("click", function () {
  for (let i = 0; i < passwordElements.length; i++) {
    passwordElements[i].textContent = generatePassword();
  }
});

passwordElements.forEach((item) =>
  item.addEventListener("click", function () {
    navigator.clipboard.writeText(item.textContent);

    alert("Copied to the clipboard!");
  })
);
