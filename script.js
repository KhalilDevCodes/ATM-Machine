let balance = 9999; // initial balance
const correctPin = "1234"; // valid pin

function insertCard() {
  document.getElementById("insertCard").classList.add("hidden");
  document.getElementById("pinSection").classList.remove("hidden");
  document.getElementById("message").innerText = "";
}

function checkPin() {
  let pin = document.getElementById("pinInput").value;
  if (pin === correctPin) {
    document.getElementById("pinSection").classList.add("hidden");
    document.getElementById("options").classList.remove("hidden");
    document.getElementById("message").innerText = "Login Successful!";
  } else {
    document.getElementById("message").innerText = "Invalid PIN. Try again.";
  }
}

function balanceInquiry() {
  document.getElementById("message").innerText = "Your Balance: $" + balance;
}

function showWithdraw() {
  document.getElementById("options").classList.add("hidden");
  document.getElementById("withdrawSection").classList.remove("hidden");
  document.getElementById("message").innerText = "";
}

function showDeposit() {
  document.getElementById("options").classList.add("hidden");
  document.getElementById("depositSection").classList.remove("hidden");
  document.getElementById("message").innerText = "";
}

function cashWithdrawal() {
  let amount = Number(document.getElementById("withdrawAmount").value);
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    document.getElementById("message").innerText =
      "Withdrawal Successful! New Balance: $" + balance;
  } else {
    document.getElementById("message").innerText =
      "Invalid or Insufficient Balance.";
  }
  document.getElementById("withdrawAmount").value = "";
}

function cashDeposit() {
  let amount = Number(document.getElementById("depositAmount").value);
  if (amount > 0) {
    balance += amount;
    document.getElementById("message").innerText =
      "Deposit Successful! New Balance: $" + balance;
  } else {
    document.getElementById("message").innerText = "Invalid Deposit Amount.";
  }
  document.getElementById("depositAmount").value = "";
}

function backToMenu() {
  document.getElementById("withdrawSection").classList.add("hidden");
  document.getElementById("depositSection").classList.add("hidden");
  document.getElementById("options").classList.remove("hidden");
  document.getElementById("message").innerText = "";
}

function cancel() {
  document.getElementById("options").classList.add("hidden");
  document.getElementById("withdrawSection").classList.add("hidden");
  document.getElementById("depositSection").classList.add("hidden");
  document.getElementById("insertCard").classList.remove("hidden");
  document.getElementById("message").innerText = "Please Insert Card Again.";
}
