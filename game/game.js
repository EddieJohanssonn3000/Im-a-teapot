import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import inquirer from "inquirer";
import status from "../questions/status.json" with { type: "json" };
import { addToHighscore } from "./highscore.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// KEEP SCORE
let score = 0;
let name = "";

function loadQuestions(subject) {
    const filePath = path.join(__dirname, "..", "questions", `${subject}.json`);
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}

// FETCH QUESTIONS FROM CHOSEN QUESTION LIST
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

// MAIN GAME
export async function startGame(subject) {

    // RESET SCORE FOR NEW GAME
    score = 0;

    // SHUFFLE 5 QUESTIONS FROM QESTIONS ARRAY
    const questions = loadQuestions(subject);
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, 5);

    // ASK QUESTIONS AND GIVE RESPONSE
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

    // PRINT RESULT
    console.log(`You scored ${score} out of ${selectedQuestions.length}!`);
    await getName(subject);

}

// TYPE NAME AFTER FINISHED GAME
export async function getName(subject) {
        
    // TYPE YOUR NAME AND GET ON THE LEADER BOARD
    const response = await inquirer.prompt([
        {
            type: "input",
            name: "name",
            message: "Type your name:"
        }
    ]);
    name = response.name;
    await addToHighscore(name, score, subject);
    return name;
}

export default status