// Simple form handler (you can add form submission logic)
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert("Thank you for contacting me! I'll get back to you soon.");
  this.reset();
});
