import http from 'http';
import fs from 'fs';
import path from 'path';
import process from 'process';

import inquirer from 'inquirer'; // INTERACTIVE LISTS AND MENUS IN TERMINAL
import chalk from 'chalk'; // COLOR IN TERMINAL
import ora from 'ora'; // LOADING ICON
import figlet from 'figlet'; // ASCII-ART IN TERMINAL
import CliTable3 from 'cli-table3'; // TABLES IN TERMINAL FOR SCORES

import { goBack, showMenu, showTitle } from './utils/ui.js';
import { getName, startGame } from './game/game.js';
import { addToHighscore, loadHighscore, saveHighscore, showHighscore } from './game/highscore.js';
import { start } from 'repl';

async function main() {

    while(true) {

        showTitle();
        const choice = await showMenu();
        
        // MAIN MENU COINCES
        if (choice.trim().toLowerCase() === "s") {
            await startGame();
            const backChoice = await goBack();

            if(backChoice == false) {
                console.log("Thank you for playing");
                break;
            }

        } else if (choice.trim().toLowerCase() === "h") {
            await showHighscore(loadHighscore());
            const backChoice = await goBack();
            
            if(backChoice == false) {
                console.log("Thank you for playing");
                break;
            }
            
        } else if (choice.trim().toLowerCase() === "e") {
            console.log("Goodbye.")
            break // WHILE LOOP
        }
    }
}

await main();

