document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("submitQuiz");
  if (!btn) return;
  
  btn.addEventListener("click", () => {
    const a1 = document.getElementById("q1").value.toLowerCase().trim();
    const a2 = document.getElementById("q2").value.toLowerCase().trim();
    let score = 0;
    if (a1.includes("artificial intelligence")) score++;
    if (a2.includes("machine learning")) score++;
    document.getElementById("quizResult").innerText = `You scored ${score}/2`;
  });
});
