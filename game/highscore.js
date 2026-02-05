import Table from 'cli-table3'; // CREATE TABLES IN TERMINAL TO SHOW SCORES
import fs from 'fs'
import inquirer from 'inquirer';
import { goBack, showMenu } from '../utils/ui.js';
import { startGame } from './game.js';

const highscoreFile = "./data/highscore.json";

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
export function addToHighscore(name, score) 
{
    let highscoreList = loadHighscore();  // LOAD EXISTING LIST
    
    if (score > 0) {
        highscoreList.push({
            name: name,
            score: score
        });
    }

    highscoreList.sort((a, b) => b.score - a.score); // SORT FROM HIGHEST TO LOWEST

    highscoreList = highscoreList.slice(0, 10)

    saveHighscore(highscoreList);
    
    return showHighscore(highscoreList); // SHOW TABLE

    // return highscoreList;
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
        head: ['RANK', 'NAME', 'SCORE']
    })

    let rank = 1;

    highscoreList.forEach(element => {
            table.push([rank++, element.name, element.score]);
        })
    
    console.log(table.toString());

    const choice = await goBack()

    if (choice === "n") {
        startGame();
    } else if (choice === "m") {
        showMenu();
    }
}



















