document.addEventListener('DOMContentLoaded', async () => {
  const quizForm = document.getElementById('quizForm');
  const questionsContainer = document.getElementById('questionsContainer');
  const loader = document.getElementById('loader');
  const resultBox = document.getElementById('resultBox');
  const scoreDisplay = document.getElementById('scoreDisplay');
  const authWarning = document.getElementById('authWarning');

  if (!auth.isAuthenticated()) {
    authWarning.style.display = 'block';
  }

  let questions = [];

  const renderQuestions = () => {
    questionsContainer.innerHTML = '';
    
    questions.forEach((q, index) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'question-box';
      qDiv.id = `qbox-${index}`;
      
      const optionsHtml = q.options.map((opt, optIndex) => `
        <label class="option-label" id="label-${index}-${optIndex}">
          <input type="radio" name="q-${index}" value="${optIndex}" required>
          ${opt}
        </label>
      `).join('');

      qDiv.innerHTML = `
        <h4>${index + 1}. ${q.questionText}</h4>
        <div class="options-group">
          ${optionsHtml}
        </div>
        <div class="explanation" id="exp-${index}">
          <strong>Explanation:</strong> ${q.explanation}
        </div>
      `;
      
      questionsContainer.appendChild(qDiv);
    });
  };

  try {
    const data = await api.request('/quiz', 'GET');
    questions = data;
    
    // Auto seed if empty
    if(questions.length === 0) {
      await seedQuiz();
      questions = await api.request('/quiz', 'GET');
    }

    loader.style.display = 'none';
    quizForm.style.display = 'block';
    renderQuestions();

  } catch (error) {
    loader.textContent = 'Failed to load quiz: ' + error.message;
  }

  quizForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Gather answers
    const userAnswers = [];
    let localScore = 0;

    questions.forEach((q, index) => {
      const selectedInput = document.querySelector(`input[name="q-${index}"]:checked`);
      const selectedValue = parseInt(selectedInput.value, 10);
      
      if(selectedValue === q.correctAnswerIndex) {
        localScore += 10;
        document.getElementById(`label-${index}-${selectedValue}`).classList.add('correct-ans');
      } else {
        document.getElementById(`label-${index}-${selectedValue}`).classList.add('wrong-ans');
        document.getElementById(`label-${index}-${q.correctAnswerIndex}`).classList.add('correct-ans');
      }

      // Show explanation
      document.getElementById(`exp-${index}`).style.display = 'block';

      userAnswers.push({
        questionId: q._id,
        selectedOptionIndex: selectedValue
      });
    });

    // Disable inputs and hide submit button
    const inputs = quizForm.querySelectorAll('input');
    inputs.forEach(i => i.disabled = true);
    quizForm.querySelector('button[type="submit"]').style.display = 'none';

    // Submit to server if authenticated
    if (auth.isAuthenticated()) {
      try {
        const result = await api.request('/quiz/submit', 'POST', { answers: userAnswers }, true);
        scoreDisplay.textContent = `${result.score} / ${result.totalPossible}`;
      } catch (err) {
        console.error("Score submission failed", err);
        scoreDisplay.textContent = `${localScore} / ${questions.length * 10} (Local)`;
      }
    } else {
       scoreDisplay.textContent = `${localScore} / ${questions.length * 10} (Local)`;
    }

    resultBox.style.display = 'block';
    // Scroll to top
    window.scrollTo(0, 0);
  });
});

async function seedQuiz() {
  const tempQuestions = [
    {
      questionText: 'What is the first thing you should do when an earthquake starts?',
      options: ['Run outside immediately', 'Call 911', 'Drop, Cover, and Hold On', 'Stand in a doorway'],
      correctAnswerIndex: 2,
      explanation: 'Drop to your hands and knees, Cover your head and neck under a sturdy desk or table, and Hold On until shaking stops.'
    },
    {
      questionText: 'How much water per person per day should you have in your emergency kit?',
      options: ['1 Quart', '1 Gallon', '5 Gallons', '2 Liters'],
      correctAnswerIndex: 1,
      explanation: 'A general rule of thumb is 1 gallon of water per person per day for at least 3 days.'
    },
    {
      questionText: 'What does a "Tsunami Warning" mean?',
      options: ['A tsunami is possible', 'A tsunami has been generated and is imminent', 'The ocean tide is lower than usual', 'No danger is present'],
      correctAnswerIndex: 1,
      explanation: 'A tsunami warning means a tsunami is imminent or already occurring. You should evacuate coastal areas immediately.'
    }
  ];

  if(auth.isAuthenticated()) {
    try {
      for (const q of tempQuestions) {
        await api.request('/quiz', 'POST', q, true);
      }
    } catch(e) {}
  }
}
