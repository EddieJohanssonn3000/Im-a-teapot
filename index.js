import http from 'http';
import fs from 'fs';
import path from 'path';
import process from 'process';

import inquirer from 'inquirer'; // INTERACTIVE LISTS AND MENUS IN TERMINAL
import chalk from 'chalk'; // COLOR IN TERMINAL
import ora from 'ora'; // LOADING ICON
import figlet from 'figlet'; // ASCII-ART IN TERMINAL
import CliTable3 from 'cli-table3'; // TABLES IN TERMINAL FOR SCORES

import { showMenu, showTitle } from './utils/ui.js';
import { getName, startGame } from './game/game.js';
import { addToHighscore, loadHighscore, saveHighscore, showHighscore } from './game/highscore.js';
import { start } from 'repl';

async function main() {

    while(true) {

        showTitle();
        const choice = await showMenu();
        console.log(`You chose: ${choice}`)
        
        if (choice.trim().toLowerCase() === "s") {
            await startGame();
        } else if (choice.trim().toLowerCase() === "h") {
            const backChoice = await showHighscore(loadHighscore());
            
            if (backChoice.trim().toLowerCase() === "n") {
                console.log(`You chose: ${backChoice}`)
                await startGame();
            }
            
            else if (backChoice.trim().toLowerCase() === "m") {
                console.log(`You chose: ${backChoice}`)
                await showMenu();
            }
        } 
    }
}

main();

