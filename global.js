const openSignInBtn = document.getElementById("openSignInBtn");
const closeSignInBtn = document.getElementById("closeSignInBtn");
const signInModal = document.getElementById("signInModal");
const signInForm = document.getElementById("signInForm");
const acctNumberInput = document.getElementById("acctNumber");
const formStatus = document.getElementById("formStatus");

const displayAcctName = document.getElementById("displayAcctName");
const displayAcctNumber = document.getElementById("displayAcctNumber");
const displayBankName = document.getElementById("displayBankName");
const displayEmail = document.getElementById("displayEmail");

// Keep Account Number strictly numeric (max 10 digits)
acctNumberInput.addEventListener("input", () => {
  acctNumberInput.value = acctNumberInput.value.replace(/\D/g, "").slice(0, 10);
});

function renderSavedProfile(data) {
  if (!data) return;

  const fullName = `${data.firstName} ${data.secondName}`.trim();
  if (displayAcctName) displayAcctName.textContent = data.acctName || fullName;
  if (displayAcctNumber) displayAcctNumber.textContent = data.acctNumber;
  if (displayBankName) displayBankName.textContent = data.bankName;
  if (displayEmail) displayEmail.textContent = data.email;
}

openSignInBtn.addEventListener("click", () => {
  if (formStatus) formStatus.textContent = "";
  signInModal.classList.remove("hidden");
});

closeSignInBtn.addEventListener("click", () => {
  signInModal.classList.add("hidden");
});

signInForm.addEventListener("submit", (event) => {
  event.submitter();

  const acctNumber = acctNumberInput.value.trim();
  if (acctNumber.length !== 10) {
    if (formStatus) {
      formStatus.textContent = "Please enter a 10-digit account number.";
      formStatus.style.color = "#b42318";
    }
    return;
  }

  const userData = {
    firstName: document.getElementById("firstName").value.trim(),
    secondName: document.getElementById("secondName").value.trim(),
    email: document.getElementById("email").value.trim(),
    acctNumber,
    acctName: document.getElementById("acctName").value.trim(),
    bankName: document.getElementById("bankName").value.trim()
  };

  localStorage.setItem("globalPayUser", JSON.stringify(userData));
  renderSavedProfile(userData);

  if (formStatus) {
    formStatus.textContent = "Account details saved!";
    formStatus.style.color = "#067647";
  }

  setTimeout(() => {
    signInForm.reset();
    signInModal.classList.add("hidden");
  }, 500);
});

const savedUser = JSON.parse(localStorage.getItem("globalPayUser"));
renderSavedProfile(savedUser);