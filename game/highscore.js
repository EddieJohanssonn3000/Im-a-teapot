// Skapa en funktion showHighscore() - laddar listan och visar den i en tabell

import Table from 'cli-table3'; // CREATE TABLES IN TERMINAL TO SHOW SCORES
import fs from 'fs'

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
    const highscoreList = loadHighscore();  // LOAD EXISTING LIST
    
    if (score > 0) {
        highscoreList.push({
            name: name,
            score: score
        });
    }

    highscoreList.sort((a, b) => b.score - a.score); // SORT FROM HIGHEST TO LOWEST

    const topList = highscoreList.slice(0, 10)

    saveHighscore(topList);
    
    return showHighscore(topList); // SHOW TABLE

    // return highscoreList;
}


// SAVE THE 10 BEST RESULTS
export function saveHighscore(topList)
{
    try {
        fs.writeFileSync(highscoreFile, JSON.stringify(topList, null, 2))
    } catch (error) {
        console.log("Could not save highscore")
    }
}


// SHOW HIGHSCORES IN TABLE
export function showHighscore(highscoreList) {
    const table = new Table({
        head: ['NAME', 'SCORE']
    })

    highscoreList.forEach(element => {
            table.push([element.name, element.score]);
        })
    
    console.log(table.toString());

}



















