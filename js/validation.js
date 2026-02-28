// form-validation.js

document.addEventListener("DOMContentLoaded", function() { // initializes javascript when the DOM is ready and starts the function
  const form = document.getElementById("contactForm"); // get the elements to further manipulation
  const textArea = document.getElementById("textArea");
  const textCounter = document.getElementById("textCounter");

  // add the event 'submit' to the form
  form.addEventListener("submit", function(event) {
    event.preventDefault(); // avoid its sending with default values

    if (!form.checkValidity()) { // deny sending the form if the values entered are not valid
      event.stopPropagation();
      form.classList.add("was-validated"); // add Bootstrap class 'was-validated' to show up the error messages
      return;
    }

    // if all values entered are valid:
    form.classList.remove("was-validated"); // remove Bootstrap class 'was-validated'
    showSuccessMessage("✅ Form submitted successfully!"); // show success message
    form.reset(); // reset all fields to default 
    if (textCounter) textCounter.textContent = "0 / 500 characters"; // reset text counter 
  });

  // text counter
  if (textArea && textCounter) {
    textArea.addEventListener("input", () => { // 'input' happens whenever the user types or backspaces
      const currentLength = textArea.value.length;
      textCounter.textContent = `${currentLength} / 500 characters`;
    });
  }

  // success message 
  function showSuccessMessage(message) {
    const existingAlert = document.querySelector(".success-alert");
    if (existingAlert) existingAlert.remove(); // remove older alerts, if exists 

    const alert = document.createElement("div"); // create a new box for the message 
    alert.className = "alert alert-success text-center success-alert"; // Bootstrap alert class
    alert.textContent = message;
    form.parentNode.insertBefore(alert, form); // places the alert above the form
  }
});

/* =============================== REFERENCES ===============================================

1 - Content based in:				
1.1 - JavaScript and Bootstrap Tutorials from https://www.w3schools.com/
1.2 - Bootstrap Docs https://getbootstrap.com/docs
1.3 - Web Development Course from https://www.udemy.com/course/web-completo/
1.4 - Class notes

============================================================================================= */