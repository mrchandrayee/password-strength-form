const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("togglePassword");
const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const strengthBar = document.getElementById("strengthBar");
const formMessage = document.getElementById("formMessage");
const submitButton = document.querySelector(".submit-btn");

const rules = {
  length: value => value.length >= 8,
  upper: value => /[A-Z]/.test(value),
  lower: value => /[a-z]/.test(value),
  number: value => /\d/.test(value),
  special: value => /[^A-Za-z0-9]/.test(value)
};

function getStrength(value) {
  const passed = Object.entries(rules).filter(([, test]) => test(value)).length;
  if (!value) return { score: 0, label: "Enter password", color: "#ef5362" };
  if (passed <= 2) return { score: Math.max(1, passed), label: "Weak", color: "#ef5362" };
  if (passed === 3) return { score: 3, label: "Medium", color: "#f3ae43" };
  if (passed === 4) return { score: 4, label: "Strong", color: "#24c98b" };
  return { score: 5, label: "Very Strong", color: "#18e5a0" };
}

function updateStrength() {
  const value = passwordInput.value;
  let passed = 0;
  for (const [name, test] of Object.entries(rules)) {
    const valid = test(value);
    if (valid) passed++;
    const item = document.querySelector(`[data-rule="${name}"]`);
    item.classList.toggle("valid", valid);
    item.setAttribute("aria-label", `${name}: ${valid ? "passed" : "not met"}`);
  }

  const result = getStrength(value);
  strengthText.textContent = result.label;
  strengthText.style.color = result.color;
  strengthFill.style.width = `${result.score * 20}%`;
  strengthFill.style.background = result.color;
  strengthBar.setAttribute("aria-valuenow", String(result.score));
  submitButton.disabled = passed !== 5;
  if (formMessage.textContent) formMessage.textContent = "";
}

passwordInput.addEventListener("input", updateStrength);

toggleButton.addEventListener("click", () => {
  const showing = passwordInput.type === "password";
  passwordInput.type = showing ? "text" : "password";
  toggleButton.setAttribute("aria-label", showing ? "Hide password" : "Show password");
  toggleButton.setAttribute("aria-pressed", String(showing));
});

document.getElementById("passwordForm").addEventListener("submit", event => {
  event.preventDefault();
  const value = passwordInput.value;
  const valid = Object.values(rules).every(test => test(value));
  if (!valid) {
    formMessage.style.color = "#ff7884";
    formMessage.textContent = "Please meet all password requirements.";
    return;
  }
  formMessage.style.color = "#48e4ac";
  formMessage.textContent = "Password accepted — demo form submitted.";
});

updateStrength();