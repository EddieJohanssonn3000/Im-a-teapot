// TITLE
import figlet from 'figlet';
import chalk from 'chalk';

// MENU
import { select, confirm } from '@inquirer/prompts';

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
    const newChoice = await confirm({
        message: 'Go back to menu?'
    });

    return newChoice;
}