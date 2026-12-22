// This is a frontend demo. Tokens reset when the page is refreshed.
const bookingForm = document.getElementById("bookingForm");
const patientNameInput = document.getElementById("patientName");
const visitTypeInput = document.getElementById("visitType");
const formMessage = document.getElementById("formMessage");
const tokenResult = document.getElementById("tokenResult");
const resultNumber = document.getElementById("resultNumber");
const resultText = document.getElementById("resultText");
const resetButton = document.getElementById("resetButton");

let nextTokenNumber = 1;

bookingForm.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page after form submission.
  event.preventDefault();

  const patientName = patientNameInput.value.trim();
  const visitType = visitTypeInput.value;

  if (patientName === "" || visitType === "") {
    formMessage.textContent = "Please complete both fields.";
    return;
  }

  // Create a readable token number, such as 01, 02, 03.
  const formattedToken = String(nextTokenNumber).padStart(2, "0");

  resultNumber.textContent = "#" + formattedToken;
  resultText.textContent = "Thanks, " + patientName + ". Your " + visitType.toLowerCase() + " demo token is ready.";

  nextTokenNumber += 1;
  bookingForm.hidden = true;
  tokenResult.hidden = false;
  formMessage.textContent = "";
});

resetButton.addEventListener("click", function () {
  bookingForm.reset();
  bookingForm.hidden = false;
  tokenResult.hidden = true;
  patientNameInput.focus();
});
