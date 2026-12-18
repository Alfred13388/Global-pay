const availableBalanceEl = document.getElementById("availableBalance");
const targetAcctName = document.getElementById("targetAcctName");
const targetAcctNumber = document.getElementById("targetAcctNumber");
const targetBankName = document.getElementById("targetBankName");
const withdrawForm = document.getElementById("withdrawForm");
const withdrawAmountInput = document.getElementById("withdrawAmount");
const withdrawStatus = document.getElementById("withdrawStatus");

const MIN_WITHDRAW = 5000;
const MAX_WITHDRAW = 20500;
const DEFAULT_BALANCE = 20450.10;

let currentBalance = localStorage.getItem("globalPayBalance") !== null
  ? parseFloat(localStorage.getItem("globalPayBalance"))
  : DEFAULT_BALANCE;

function formatNGN(amount) {
  return `${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} NGN`;
}

availableBalanceEl.textContent = formatNGN(currentBalance);

const savedUser = JSON.parse(localStorage.getItem("globalPayUser"));
if (savedUser) {
  targetAcctName.textContent = savedUser.acctName || `${savedUser.firstName} ${savedUser.secondName}`;
  targetAcctNumber.textContent = savedUser.acctNumber || "Not set";
  targetBankName.textContent = savedUser.bankName || "Not set";
}

withdrawForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const amount = parseFloat(withdrawAmountInput.value);

  if (isNaN(amount) || amount < MIN_WITHDRAW) {
    withdrawStatus.textContent = "Minimum withdrawal amount is 5,000.00 NGN.";
    withdrawStatus.style.color = "#b42318";
    return;
  }

  if (amount > MAX_WITHDRAW) {
    withdrawStatus.textContent = "Maximum withdrawal amount is 20,450.00 NGN.";
    withdrawStatus.style.color = "#b42318";
    return;
  }

  if (amount > currentBalance) {
    withdrawStatus.textContent = "Insufficient available balance.";
    withdrawStatus.style.color = "#b42318";
    return;
  }

  currentBalance = Number((currentBalance - amount).toFixed(2));
  localStorage.setItem("globalPayBalance", currentBalance.toString());

  const totalWithdrawn = (parseFloat(localStorage.getItem("globalPayWithdrawn")) || 0) + amount;
  localStorage.setItem("globalPayWithdrawn", totalWithdrawn.toFixed(2));

  availableBalanceEl.textContent = formatNGN(currentBalance);
  withdrawStatus.textContent = `Withdrawal of ${formatNGN(amount)} submitted!`;
  withdrawStatus.style.color = "#067647";
  withdrawForm.reset();
});