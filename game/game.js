// Importera addToHighscore från highscore.js
// Anropa addToHighscore(name, score) efter att spelaren skrivit sitt namn




import fs from "fs";
import inquirer from "inquirer";
import status from "../questions/status.json" with { type: "json" };

// KEEP SCORE
let score = 0;
let name = "";
let highscoreList = []


async function askQuestion(questionObj) {
    const { answer } = await inquirer.prompt([
        {
            type: "rawlist",
            name: "answer",
            message: questionObj.question,
            choices: questionObj.choices
        }]);

        return answer === questionObj.answer;
}

export async function startGame() {
      
    const questions = [];

    // SHUFFLE 5 QUESTIONS FROM QESTIONS ARRAY
    const shuffled = [...status].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, 5);


    for (let i = 0; i < selectedQuestions.length; i++) {
        const correct = await askQuestion(selectedQuestions[i]);

        if (correct) {
            console.log('Correct!')
            score++;
        } 
        else {
            console.log(`Wrong, the correct answer is ${selectedQuestions[i].answer}`)
        }
    }
    console.log(`You scored ${score} out of ${selectedQuestions.length}!`);
    
    }

    export async function getName() {
        
        // TYPE YOUR NAME AND GET ON THE LEADER BOARD
        const response = await inquirer.prompt([
            {
                type: "input",
                name: "name",
                message: "Type your name:"
            }
        ]);
        name = response.name;  // Uppdatera den globala variabeln
        console.log(`Hello ${name}, you got ${score} points`);
        return name;
    }

    export function addToHighscore() 
    {
        if (score > 0) {
            highscoreList.push({
                name: name,
                score: score
            });
        }
        
    }
    
export default status
