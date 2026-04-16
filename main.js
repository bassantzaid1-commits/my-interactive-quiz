
// Select Elements
let countSpan = document.querySelector(".count span");
let bulletsSpanContainer = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area")
let answersArea = document.querySelector(".answers-area");
let submitButton = document.querySelector(".submit-button");
let bullets = document.querySelector(".bullets");
let resultsContainer = document.querySelector(".result");
let countdownElement = document.querySelector(".countdown");
let currentIndex = 0;
let rightAnswer = 0;
let countDowninterval;


function getQuestions() {
    myRequest = new XMLHttpRequest();

    myRequest.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            let questionObject = JSON.parse(this.responseText);
            let questionsCount = questionObject.length;
            console.log(questionsCount);
            //create Bullets+ set questions count
            createBullets(questionsCount);

            //add data
            addQuestionData(questionObject[currentIndex], questionsCount);
            // start countdown
                countdown(10,questionsCount);

            //click on submit
            submitButton.onclick = () => {
                clearInterval(countDowninterval);
                // get right answer 
                let theRightAnswer = questionObject[currentIndex].right_answer;
                console.log(theRightAnswer);

                //increse index
                currentIndex++;

                //check the answer
                checkAnswer(theRightAnswer, questionsCount);

                //Remove Previous Question
                quizArea.innerHTML = "";
                answersArea.innerHTML = "";

                addQuestionData(questionObject[currentIndex], questionsCount);

                

                //handle Bullets class
                handleBullets();

                // start countdown
                clearInterval(countDowninterval);
                countdown(10,questionsCount);

                //show results
                showResults(questionsCount);

            };


        }
    };

    myRequest.open("GET", "html_question.json", true);
    myRequest.send();
}

getQuestions();

function createBullets(num) {
    countSpan.innerHTML = num;
    //create spans 

    for (let i = 0; i < num; i++) {
        //create bullet
        let theBullet = document.createElement("span");


        // if it first span
        if (i === 0) {
            theBullet.className = "onclick";
        }

        // append bullets to main bullet container

        bulletsSpanContainer.appendChild(theBullet);


    }
}
function addQuestionData(obj, count) {
    if (currentIndex < count) {
        // Create H2 Question Title
        let questionTitle = document.createElement("h2");

        // Create Question Text
        let questionText = document.createTextNode(obj['title']);

        // Append text to H2
        questionTitle.appendChild(questionText);

        // Append H2 to quiz area

        quizArea.appendChild(questionTitle);

        // Create The Answers
        for (let i = 1; i <= 4; i++) {

            // Create Main Answer Div
            let mainDiv = document.createElement("div");

            // Add Class To Main Div
            mainDiv.className = "answer";

            // Create Radio Input
            let radioInput = document.createElement("input");

            // Add Type + Name + Id + Data-Attribute
            radioInput.name = 'question';
            radioInput.type = 'radio';
            radioInput.id = `answer_${i}`;
            radioInput.dataset.answer = obj[`answer_${i}`];

            //make first option selected
            if (i === 1) {
                radioInput.checked = true;
            }

            //create label
            let theLabel = document.createElement("label");

            // add for attribute

            theLabel.htmlFor = `answer_${i}`;

            //create text label
            let theLabelText = document.createTextNode(obj[`answer_${i}`]);

            // add text to label
            theLabel.appendChild(theLabelText);

            // add input + label to main div
            mainDiv.appendChild(radioInput);
            mainDiv.appendChild(theLabel);

            // append all Divs to answers area
            answersArea.appendChild(mainDiv);


        }
    }
}
function checkAnswer(rAnswer, count) {
    let answers = document.getElementsByName("question");
    let theChoosenAnswer;

    for (let i = 0; i < answers.length; i++) {

        if (answers[i].checked) {
            theChoosenAnswer = answers[i].dataset.answer;
        }
    }


    console.log(`Right Answer Is: ${rAnswer}`);
    console.log(`Choosen Answer Is: ${theChoosenAnswer}`);

    if (rAnswer === theChoosenAnswer) {
        rightAnswer++;
        console.log("Good Answer");

    }

}

function handleBullets() {
    let bulletsSpans = document.querySelectorAll(".bullets .spans span");
    let arrayOfSpans = Array.from(bulletsSpans);
    arrayOfSpans.forEach((span, index) => {
        if (currentIndex === index) {
            span.className = "onclick";
        }
    });
}

function showResults(count) {
    let theResults;
    if (currentIndex === count) {
        quizArea.remove();
        answersArea.remove();
        submitButton.remove();
        bullets.remove();

        if (rightAnswer > count / 2 && rightAnswer < count) {
            theResults = `<span class="good">Good</span>, ${rightAnswer} From ${count} Is Good.`;
        } else if (rightAnswer === count) {
            theResults = `<span class="perfect">Perfect</span>, All Answers Is Good`;
        } else {
            theResults = `<span class="bad">Bad</span>, ${rightAnswer} From ${count} Is Good.`;
        }
         resultsContainer.innerHTML=theResults;

    }

   
}

function countdown(duration, count) {
    let currentIndex = 0; 

    if (currentIndex < count) {
        countDowninterval = setInterval(function () {
          
            let minutes = parseInt(duration / 60);
            let seconds = parseInt(duration % 60);

           
            minutes = minutes < 10 ? `0${minutes}` : minutes;
            seconds = seconds < 10 ? `0${seconds}` : seconds;

           
            countdownElement.innerHTML = `${minutes}:${seconds}`;

           
            if (--duration < 0) {
                clearInterval(countDowninterval);
                submitButton.click();
            }
            currentIndex++;
        }, 1000);
    }
}
