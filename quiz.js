const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 10 + 15?", answer: "25" },
  { question: "Which language runs in a web browser?", answer: "javascript" },
  { question: "How many days are there in a week?", answer: "7" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

    if (userAnswer !== null && userAnswer.toLowerCase().trim() === quizQuestions[i].answer) {
      alert("Correct!");
      score++;
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();