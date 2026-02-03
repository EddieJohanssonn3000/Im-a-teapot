// Importera fs - för att läsa/skriva till JSON-filen
// Skapa en funktion loadHighscore() - läser från data/highscore.json och returnerar en array
// Skapa en funktion saveHighscore() - skriver arrayen till JSON-filen
// Skapa en funktion addToHighscore(name, score) - laddar listan, lägger till ny spelare, sorterar och sparar
// Skapa en funktion showHighscore() - laddar listan och visar den i en tabell




import Table from 'cli-table3'; // TABLES IN TERMINAL FOR SCORES
import fs from 'fs'




const table = new Table({
    head: ['NAME', 'SCORE']
})

table.push(
    ['NAME', 'SCORE']
);

console.log(table.toString());








