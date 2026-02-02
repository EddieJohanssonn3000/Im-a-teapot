// TITLE
import figlet from 'figlet';
import chalk from 'chalk';

// MENU
import { select } from '@inquirer/prompts';


export function showTitle() {
    console.log(
        chalk.cyan(
            figlet.textSync("I'm a Teapot")
        )
    );
}

export async function showMenu() {
    const choice = await select({
        message: "Choose an option: ",
        choices: [
            { name: "php", value: "php" },
            { name: "node", value: "node" },
            { name: "exit", value: "exit" }
        ]
    });

    return choice;
}