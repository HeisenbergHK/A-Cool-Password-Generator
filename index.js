// All the ingredient for a strong password
const lowercase = "abcdefghijklmnopqrstuvwxyz".split("");
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const numbers = "0123456789".split("");
const symbols = "!@#$%^&*()_+[]{}|;:,.<>?".split("");

// Checkboxes
let lowercaseCheckbox = document.getElementById("lowercase-checkbox");
let uppercaseCheckbox = document.getElementById("uppercase-checkbox");
let numberCheckbox = document.getElementById("number-checkbox");
let symbolCheckbox = document.getElementById("symbol-checkbox");

// To be or not to be, that's the question
let hasLowercase = lowercaseCheckbox.checked;
let hasUppercase = uppercaseCheckbox.checked;
let hasNumber = numberCheckbox.checked;
let hasSymbol = symbolCheckbox.checked;

lowercaseCheckbox.addEventListener("change", function () {
  if (lowercaseCheckbox.checked === true) {
    hasLowercase = true;
  } else {
    hasLowercase = false;
  }
  // console.log(hasLowercase)
});

uppercaseCheckbox.addEventListener("change", function () {
  if (uppercaseCheckbox.checked === true) {
    hasUppercase = true;
  } else {
    hasUppercase = false;
  }
  // console.log(hasUppercase);
});

numberCheckbox.addEventListener("change", function () {
  if (numberCheckbox.checked === true) {
    hasNumber = true;
  } else {
    hasNumber = false;
  }
  // console.log(hasNumber);
});

symbolCheckbox.addEventListener("change", function () {
  if (symbolCheckbox.checked === true) {
    hasSymbol = true;
  } else {
    hasSymbol = false;
  }
  // console.log(hasSymbol);
});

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

let passwordLengthElement = document.getElementById("input-length");
passwordLengthElement.value = 15;
let passwordLength = passwordLengthElement.value;

passwordLengthElement.addEventListener("change", function () {
  const length = Number(passwordLengthElement.value);
  if (length <= 0) {
    alert("Dude, Increase the length!");
  }
  passwordLength = length;
  console.log(length);
});

function generatePassword() {
  const chars = getFinalArray();
  let password = "";

  if (chars.passwordLength === 0 || passwordLength === 0) return null;

  for (let i = 0; i < passwordLength; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}

let generatePasswordBtn = document.getElementById("gp-btn-el");
let passwordElements = document.querySelectorAll(".pass");

function updatePassword() {
  for (let i = 0; i < passwordElements.length; i++) {
    const password = generatePassword();

    if (!password) {
      alert("I can't make password using thin air!");
      break;
    } else {
      passwordElements[i].textContent = password;
    }
  }
}

generatePasswordBtn.addEventListener("click", updatePassword);

passwordElements.forEach((item) =>
  item.addEventListener("click", function () {
    if (item.textContent.trim() === "") {
      return;
    }
    navigator.clipboard.writeText(item.textContent);

    alert("Copied to the clipboard!");
  })
);
