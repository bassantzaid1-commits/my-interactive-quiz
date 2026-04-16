document.addEventListener("DOMContentLoaded", function () {
  const startBtn = document.getElementById("startBtn");

  startBtn.addEventListener("click", function () {
    setTimeout(function () {
      window.location.href = "index.html"; 
    }, 1000); 
  });
});