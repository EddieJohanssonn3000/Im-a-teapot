// TITLE
import figlet from 'figlet';
import chalk from 'chalk';

// MENU
import { select } from '@inquirer/prompts';


export function showTitle() {
    console.log(
        chalk.yellowBright(
            figlet.textSync("I'm a Teapot")
        )
    );
}

export async function showMenu() {
    const choice = await select({
        message: "Choose an option: ",
        choices: [
            { name: "START (S)", value: "s" },
            { name: "HIGHSCORE (H)", value: "h" },
            { name: "EXIT (E)", value: "e" }
        ]
    });

    return choice;
}

export async function goBack() {
    const newChoice = await select({
        message: "Start new game or go back to menu.",
        choices: [
            { name: "NEW GAME (N)", value: "n" },
            { name: "BACK TO MENY (B)", value: "b" }
        ]
    });

    return newChoice;
}