document.getElementById("admissionForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("ackMessage").classList.remove("d-none");
  this.reset();
});
