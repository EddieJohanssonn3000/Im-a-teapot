#!/usr/bin/env node

import { chooseSubject, displayFiglet, goBack, showMenu } from './utils/ui.js'; 
import { startGame } from './game/game.js';
import { loadHighscore, saveHighscore, showHighscore } from './game/highscore.js';

async function main() {

    while(true) {

        console.clear();
        displayFiglet("I'm a teapot");
        const choice = await showMenu();
        
        // MAIN MENU COINCES
        if (choice === "p") {
            const subject = await chooseSubject();
            
            await startGame(subject);
            const backChoice = await goBack();

            if(backChoice == false) {
                console.log(displayFiglet("Thanks for playing"));
                break;
            }

        } else if (choice === "h") {
            await showHighscore(loadHighscore());
            const backChoice = await goBack();
            
            if(backChoice == false) {
                console.log(displayFiglet("Thanks for playing"));
                break;
            }
            
        } else if (choice === "e") {
            console.log(displayFiglet("Goodbye"));
            break // WHILE LOOP
        }
    }
}

await main();

