// script.js

// Just testing if the JS file is linked properly
console.log("JavaScript is working!");

// Highlight the nav link that was clicked
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    // Remove active class from all links
    document.querySelectorAll("nav a").forEach(l => l.classList.remove("active"));
    // Add it to the clicked one
    link.classList.add("active");
  });
});

// Contact form validation (only runs if we're on the contact page)
const contactForm = document.querySelector("form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Don’t actually submit the form

    // Get input values
    const name = contactForm.querySelector("input[name='name']");
    const email = contactForm.querySelector("input[name='email']");
    const message = contactForm.querySelector("textarea[name='message']");

    // Check if any field is empty
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      alert("Please fill in all the fields.");
      return;
    }

    // Very simple check for valid email
    if (!email.value.includes("@")) {
      alert("That doesn't look like a valid email.");
      return;
    }

    // If all is good, show a success message
    alert("Thanks! Your message has been sent.");
    contactForm.reset(); // Clear the form
  });
}
