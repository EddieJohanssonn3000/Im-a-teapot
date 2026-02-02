import fs from "fs";
import inquirer from "inquirer";
import status from "../questions/status.json" with { type: "json" };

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


    // KEEP SCORE
    let score = 0;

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
    
    // TYPE YOUR NAME AND GET ON THE LEADER BOARD
}



export default status
