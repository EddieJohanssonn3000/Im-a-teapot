// Skapa en funktion loadHighscore() - läser från data/highscore.json och returnerar en array
// Skapa en funktion saveHighscore() - skriver arrayen till JSON-filen
// Skapa en funktion addToHighscore(name, score) - laddar listan, lägger till ny spelare, sorterar och sparar

// Skapa en funktion showHighscore() - laddar listan och visar den i en tabell

import Table from 'cli-table3'; // TABLES IN TERMINAL FOR SCORES
import fs from 'fs'

const highscoreFile = "../data/highscore.json"

// READ DATA FROM HIGHSCORE.JSONa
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

export function saveHighscore(highscoreList)
{
    try {
        fs.writeFileSync(highscoreFile, JSON.stringify(highscoreList, null, 2))
    } catch (error) {
        console.log("Could not save highscore")
    }
}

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

    const topList = highscoreList.slice(0, 5)
    saveHighscore(topList);
    
    return highscoreList;
}

export function showHighscore() {
    const table = new Table({
        head: ['NAME', 'SCORE']
    })

}










// table.push(
//     ['NAME', 'SCORE']
// );

// console.log(table.toString());








