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
            { name: "PHP", value: "php" },
            { name: "NODE", value: "node" },
            { name: "EXIT", value: "exit" }
        ]
    });

    return choice;
}