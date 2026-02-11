import Table from 'cli-table3'; // CREATE TABLES IN TERMINAL TO SHOW SCORES
import fs from 'fs'
import path from 'path';
import { fileURLToPath } from 'url';
import inquirer from 'inquirer';
import { displayFiglet, goBack, showMenu } from '../utils/ui.js';
import { startGame } from './game.js';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const highscoreFile = path.join(__dirname, "..", "data", "highscore.json");

// READ DATA FROM HIGHSCORE.JSON FILE
export function loadHighscore()
{
    try {
        if (fs.existsSync(highscoreFile)) {
            const data = fs.readFileSync(highscoreFile, 'utf-8');
            return JSON.parse(data);
        }
    } catch (error) {
            console.log("Could not load highscore.")
        }

    return [];
}


// ADD TO HIGHSCORE.JSON, SORT AND SAVE TOP 10
export function addToHighscore(name, score, subject) 
{
    let highscoreList = loadHighscore();  // LOAD EXISTING LIST

    // CHECK WITH LAST ITEM IN LIST, OR SET 0
    const lowestScore = highscoreList[highscoreList.length - 1]?.score || 0;
    // IF LIST IS LESS THAN 10, OR SCORE IS HIGHER THAN LAST ITEM ON LIST
    const willMakeTop10 = highscoreList.length < 10 || score > lowestScore;
    
    if (score > 0) {
        highscoreList.push({
            name: name,
            score: score,
            subject: subject.toUpperCase()
        });
    }

    highscoreList.sort((a, b) => b.score - a.score); // SORT FROM HIGHEST TO LOWEST

    highscoreList = highscoreList.slice(0, 10)

    // CHECK IF RESULT MADE THE HIGHSCORE LIST
    const madeTop10 = highscoreList.some(result => result.name === name && result.score === score);

    if (willMakeTop10 && madeTop10) {
        console.log(chalk.yellowBright(('\nCongratulations! You made top 10 🥳'.toUpperCase())));
    }

    saveHighscore(highscoreList);
    return showHighscore(highscoreList); // SHOW TABLE

}


// SAVE THE 10 BEST RESULTS
export function saveHighscore(highscoreList)
{
    try {
        fs.writeFileSync(highscoreFile, JSON.stringify(highscoreList, null, 2))
    } catch (error) {
        console.log("Could not save highscore")
    }
}



// SHOW HIGHSCORES IN TABLE
export async function showHighscore(highscoreList) {
    const table = new Table({
        head: ['RANK', 'NAME', 'SUBJECT', 'SCORE']
    })

    let rank = 1;

    highscoreList.forEach(element => {
            table.push([rank++, element.name, element.subject, element.score]);
        })
    
    console.log(table.toString());
 

}



















