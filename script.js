// Script for index.html button
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("clickMe");
  const msg = document.getElementById("msg");
  if (btn && msg) {
    btn.addEventListener("click", () => {
      msg.innerText = "Hello! JavaScript is working 🎉";
    });
  }

  // Script for js.html form validation
  const form = document.getElementById("myForm");
  const formMsg = document.getElementById("formMsg");
  if (form && formMsg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let msgText = "";

      if (name === "" || email === "") {
        msgText = "All fields are required!";
        formMsg.className = "text-danger fw-bold";
      } else if (!/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(email)) {
        msgText = "Invalid email format!";
        formMsg.className = "text-warning fw-bold";
      } else {
        msgText = "Form submitted successfully!";
        formMsg.className = "text-success fw-bold";
      }
      formMsg.innerText = msgText;
    });
  }
});
