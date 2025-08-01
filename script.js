const questions = [
  {
    question: "1. Which of the following is a national political party?",
    options: ["Shiv Sena", "DMK", "BJP", "AIMIM"],
    answer: "BJP"
  },
  {
    question: "2. What is the main aim of a political party?",
    options: ["To earn money", "To form government", "To fight wars", "To help NGOs"],
    answer: "To form government"
  },
  {
    question: "3. Which of these is NOT a function of political parties?",
    options: ["Contesting elections", "Forming laws", "Selling goods", "Shaping public opinion"],
    answer: "Selling goods"
  },
  {
    question: "4. The Election Commission recognizes parties as national or state based on:",
    options: ["Symbols", "Ideology", "Performance", "Area"],
    answer: "Performance"
  },
  {
    question: "5. The Indian National Congress was founded in:",
    options: ["1885", "1947", "1950", "1919"],
    answer: "1885"
  },
  {
    question: "6. Which party is associated with the Bahujan Samaj?",
    options: ["BJP", "BSP", "CPI", "INC"],
    answer: "BSP"
  },
  {
    question: "7. What is a one-party system?",
    options: ["Only one candidate", "Only one party exists", "Only one voter", "None of these"],
    answer: "Only one party exists"
  },
  {
    question: "8. A multi-party system allows:",
    options: ["Only one party to contest", "Two parties only", "Multiple parties to contest elections", "No elections"],
    answer: "Multiple parties to contest elections"
  },
  {
    question: "9. Which party is known for Hindutva ideology?",
    options: ["BJP", "INC", "TMC", "CPI(M)"],
    answer: "BJP"
  },
  {
    question: "10. Regional parties represent:",
    options: ["Whole country", "Foreign countries", "Specific states or regions", "Cities only"],
    answer: "Specific states or regions"
  },
  {
    question: "11. Which party was formed by Jayalalitha?",
    options: ["DMK", "AIADMK", "INC", "TDP"],
    answer: "AIADMK"
  },
  {
    question: "12. The symbol of Congress Party is:",
    options: ["Lotus", "Elephant", "Hand", "Cycle"],
    answer: "Hand"
  },
  {
    question: "13. Which party is led by Mamata Banerjee?",
    options: ["BJP", "TMC", "AAP", "INC"],
    answer: "TMC"
  },
  {
    question: "14. Communist ideology is followed by:",
    options: ["BJP", "TMC", "INC", "CPI(M)"],
    answer: "CPI(M)"
  },
  {
    question: "15. AAP stands for:",
    options: ["All Active Party", "Aam Aadmi Party", "All About Politics", "Anti Alliance Party"],
    answer: "Aam Aadmi Party"
  },
  {
    question: "16. A political party needs how many seats to be recognized as national?",
    options: ["2", "6", "12", "4"],
    answer: "6"
  },
  {
    question: "17. What is the main challenge political parties face?",
    options: ["Money shortage", "Violence", "Lack of trust", "Dynastic succession"],
    answer: "Dynastic succession"
  },
  {
    question: "18. Who allots symbols to political parties?",
    options: ["Government", "Supreme Court", "Prime Minister", "Election Commission"],
    answer: "Election Commission"
  },
  {
    question: "19. Which party formed government in 2014 in India?",
    options: ["INC", "TMC", "BJP", "AAP"],
    answer: "BJP"
  },
  {
    question: "20. Which party was founded by Kanshi Ram?",
    options: ["BSP", "DMK", "CPI", "TDP"],
    answer: "BSP"
  }
];

// Render quiz
const quizForm = document.getElementById("quizForm");

questions.forEach((q, index) => {
  const questionDiv = document.createElement("div");
  questionDiv.classList.add("question");
  questionDiv.innerHTML = `<p>${q.question}</p>`;
  q.options.forEach(opt => {
    questionDiv.innerHTML += `
      <label>
        <input type="radio" name="q${index}" value="${opt}" required> ${opt}
      </label><br>`;
  });
  quizForm.appendChild(questionDiv);
});

// Handle submission
document.getElementById("submitBtn").addEventListener("click", function(e) {
  e.preventDefault();
  let score = 0;
  questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && selected.value === q.answer) {
      score++;
    }
  });
  document.getElementById("result").innerText = `Your Score: ${score} / ${questions.length}`;
});
