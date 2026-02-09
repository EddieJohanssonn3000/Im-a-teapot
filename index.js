import http from 'http';
import fs from 'fs';
import path from 'path';
import process from 'process';

import inquirer from 'inquirer'; // INTERACTIVE LISTS AND MENUS IN TERMINAL
import chalk from 'chalk'; // COLOR IN TERMINAL
import ora from 'ora'; // LOADING ICON
import figlet from 'figlet'; // ASCII-ART IN TERMINAL
import CliTable3 from 'cli-table3'; // TABLES IN TERMINAL FOR SCORES

import { chooseSubject, displayFiglet, goBack, showMenu } from './utils/ui.js';
import { getName, startGame } from './game/game.js';
import { addToHighscore, loadHighscore, saveHighscore, showHighscore } from './game/highscore.js';
import { start } from 'repl';

async function main() {

    while(true) {

        displayFiglet("I'm a teapot");
        const choice = await showMenu();
        
        // MAIN MENU COINCES
        if (choice !== "s" && choice !== "h" && choice !== "e") {
            console.log("Invalid choice, try again.");

        } else if (choice === "s") {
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

