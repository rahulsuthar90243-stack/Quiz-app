const quizData = [
  {
    question:
      "Which HTML element is used to define the most important (largest) heading?",
    options: ["A) <heading>", "B) <h6>", "C) <head>", "D) <h1>"],
    correct: 3,
  },

  {
    question:
      "Which CSS property is used to change the text color of an element?",
    options: [
      "A) font-size",
      "B) background-color",
      "C) color",
      "D) text-color",
    ],
    correct: 2,
  },

  {
    question: "How do you write 'Hello World' in an alert box in JavaScript?",
    options: [
      'A) msg("Hello World");',
      'B) alert("Hello World");',
      'C) msgBox("Hello World");',
      'D) alertBox("Hello World");',
    ],
    correct: 1,
  },

  {
    question:
      "Which CSS property is used to create space between the content and border of an element?",
    options: ["A) margin", "B) spacing", "C) border-spacing", "D) padding"],
    correct: 3,
  },

  {
  question: "Which keyword is used to declare a variable in JavaScript?",
  options: [
    "A) var",
    "B) int",
    "C) string",
    "D) variable",
  ],
  correct: 0,
},

{
  question: "Which symbol is used for single-line comments in JavaScript?",
  options: [
    "A) <!-- -->",
    "B) //",
    "C) ##",
    "D) **",
  ],
  correct: 1,
},

{
  question: "Which method is used to print something in the browser console?",
  options: [
    "A) console.log()",
    "B) print()",
    "C) echo()",
    "D) console.print()",
  ],
  correct: 0,
},

{
  question: "Which company developed JavaScript?",
  options: [
    "A) Microsoft",
    "B) Google",
    "C) Netscape",
    "D) Oracle",
  ],
  correct: 2,
},

{
  question: "Which operator is used to assign a value to a variable?",
  options: [
    "A) =",
    "B) ==",
    "C) ===",
    "D) :",
  ],
  correct: 0,
},

{
  question: "Which method converts JSON data into a JavaScript object?",
  options: [
    "A) JSON.parse()",
    "B) JSON.stringify()",
    "C) JSON.convert()",
    "D) JSON.toObject()",
  ],
  correct: 0,
},

{
  question: "Which HTML tag is used to link JavaScript?",
  options: [
    "A) <javascript>",
    "B) <script>",
    "C) <js>",
    "D) <linkjs>",
  ],
  correct: 1,
},

{
  question: "Which method is used to select an element by ID?",
  options: [
    "A) getElementById()",
    "B) querySelectorAll()",
    "C) getElementsByClassName()",
    "D) getElementsByTagName()",
  ],
  correct: 0,
},

{
  question: "Which keyword is used to define a function in JavaScript?",
  options: [
    "A) func",
    "B) function",
    "C) define",
    "D) method",
  ],
  correct: 1,
},

{
  question: "Which JavaScript method is used to add an element at the end of an array?",
  options: [
    "A) push()",
    "B) pop()",
    "C) shift()",
    "D) unshift()",
  ],
  correct: 0,
},
];

const answerElm = document.querySelectorAll("#ans");
const [questionElm, option_1, option_2, option_3, option_4] =
  document.querySelectorAll(
    "#question, #option_1, #option_2, #option_3, #option_4",
  );
const submitBtn = document.querySelector("#submit");

let currentQuiz = 0;
let score = 0;

const loadQuiz = () => {
  const { question, options } = quizData[currentQuiz];
  console.log(options);
  questionElm.innerText = `${currentQuiz + 1}. ${question}`;

  options.forEach((curOption, index) => {
    window[`option_${index + 1}`].innerText = curOption;
  });
};

loadQuiz();

const getSelectedOption = () => {
  let ans_index;
  answerElm.forEach((curOption, index) => {
    if (curOption.checked) {
      ans_index = index;
    }
  });
  return ans_index;
};

const deselectedAnswers = () => {
  return answerElm.forEach((curElm) => (curElm.checked = false));
};

submitBtn.addEventListener("click", () => {
  const selectedOptionIndex = getSelectedOption();
  // console.log(selectedOptionIndex);

  if (selectedOptionIndex === quizData[currentQuiz].correct) {
    score++;
  }

  currentQuiz++;

  if (currentQuiz < quizData.length) {
    deselectedAnswers();
    loadQuiz();
  } else {
    quiz.innerHTML = `
   <div class="result">
   <h2>Your Score: ${score}/${quizData.length} Correct Answers</h2>
    <div class="score-bar">
    <div class="score-fill" style="width:${(score / quizData.length) * 100}%"></div>
    </div>
    <p>Congratulations on completing the quiz!</p>
    <button class="reload-button" onclick="location.reload()">Play Again</button>
    </div>
`;
  }
});
