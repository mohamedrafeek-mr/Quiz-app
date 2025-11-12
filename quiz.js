const questions = [
    {
        question: "Which is largest animal in the world?",
        answers: [

            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
            
        ]
    },

     {
        question: "Which planet is known as the Red Planet?",
        answers: [

            { text: "Venus", correct: false },
            { text: "Blue Jupiter", correct: false },
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            
        ]
    },

    {
        question: "What is the largest organ in the human body?",
        answers: [

            { text: "Heart", correct: false },
            { text: "Liver Jupiter", correct: false },
            { text: "Skin", correct: true },
            { text: "Brain", correct: false },
            
        ]
    },

    {
        question: "What is the hardest natural substance on Earth?",
        answers: [

            { text: "Silver", correct: false },
            { text: "Diamond", correct: true },
            { text: "Iron", correct: false },
            { text: "Gold", correct: false },
            
        ]
    },

    {
        question: "What is the hardest natural substance on Earth?",
        answers: [

            { text: "B. R. Ambedkar", correct: true },
            { text: "Jawaharlal Nehru", correct: false },
            { text: "Sardar Vallabhbhai Patel", correct: false },
            { text: "Mahatma Gandhi", correct: false },
            
        ]
    },

    {
         question: "Which is the smallest continent in the world?",
         answers: [
            { text: "Europe", correct: false },
            { text: "South America", correct: false },
            { text: "Antarctica", correct: false },
            { text: "Australia", correct: true },
            
        ]
    },

    {
        question: "Which is the largest planet in our solar system?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Jupiter", correct: true },
            { text: "Saturn", correct: false },
            { text: "Neptune", correct: false },
            
        ]
    },

    {
        question: "In which year did India get independence?",
        answers: [
            { text: "1942", correct: false },
            { text: "1947", correct: true },
            { text: "1950", correct: false },
            { text: "1930", correct: false },
            
        ]
    },
    
    {
         question: "Which gas do plants absorb from the atmosphere?",
               answers: [
            { text: "Oxygen", correct: false },
            { text: "Carbon Dioxide", correct: true },
            { text: "Nitrogen", correct: false },
            { text: "Hydrogen", correct: false },
            
        ]
    },

    {
        question: "Which is the longest river in the world?",
        answers: [
            { text: "Amazon River", correct: false },
            { text: "Nile River", correct: true },
            { text: "Ganga River", correct: false },
            { text: "Yangtze River", correct: false },
            
        ]
    },

] 

const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-button")
const nextButton = document.getElementById("next-btn")

let currentQuestionIndex = 0
let score = 0

function startQuiz(){
    currentQuestionIndex = 0
    score = 0
    nextButton.innerHTML = "Next"
    showQusetion()
}

function showQusetion(){
    resetState()
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.innerHTML = answer.text
        button.classList.add("btn")
        answerButtons.appendChild(button)
        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
    })

}


function resetState(){
    nextButton.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e){
    const selectBtn = e.target
    const isCorrect =selectBtn.dataset.correct === "true"
    if(isCorrect){
        selectBtn.classList.add("correct")
        score++
    }
    else{
        selectBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        button.disabled = true
    })
    nextButton.style.display = "block"
}
function showScore(){
    resetState()
    questionElement.innerHTML = `Your Scored ${score} Out of ${questions.length}!`
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"

}

function handleNextButton(){
    currentQuestionIndex++
    if(currentQuestionIndex < questions.length){
        showQusetion()
    }
    else{
        showScore()
    }
}

nextButton.addEventListener ("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton()
    }
    else{
        startQuiz()
    }
})
startQuiz()