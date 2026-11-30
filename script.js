const form = document.getElementById("feedbackForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const feedbackInput = document.getElementById("feedback");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const feedbackError = document.getElementById("feedbackError");
const message = document.getElementById("message");
const resultCard = document.getElementById("resultCard");
const counter = document.getElementById("counter");

const MIN_FEEDBACK = 10;
const MAX_FEEDBACK = 300;

feedbackInput.addEventListener("input", () => {
  counter.textContent = `${feedbackInput.value.length} / ${MAX_FEEDBACK}`;
});

function clearErrors() {
  nameError.textContent = "";
  emailError.textContent = "";
  feedbackError.textContent = "";
  message.textContent = "";
  message.className = "message";
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const feedback = feedbackInput.value.trim();
  let isValid = true;

  if (!name) {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  if (!email) {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!validEmail(email)) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  if (!feedback) {
    feedbackError.textContent = "Feedback is required.";
    isValid = false;
  } else if (feedback.length < MIN_FEEDBACK || feedback.length > MAX_FEEDBACK) {
    feedbackError.textContent =
      `Feedback must be between ${MIN_FEEDBACK} and ${MAX_FEEDBACK} characters.`;
    isValid = false;
  }

  if (!isValid) {
    message.textContent = "Please correct the highlighted fields.";
    message.classList.add("failure");
    resultCard.hidden = true;
    return;
  }

  // SECURITY: user input is rendered as plain text.
  // textContent prevents strings such as <script>...</script>
  // from being interpreted or executed as HTML/JavaScript.
  document.getElementById("safeName").textContent = name;
  document.getElementById("safeEmail").textContent = email;
  document.getElementById("safeFeedback").textContent = feedback;

  resultCard.hidden = false;
  message.textContent = "Feedback submitted successfully.";
  message.classList.add("success");
});
