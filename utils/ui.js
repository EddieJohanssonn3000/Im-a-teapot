// TITLE
import figlet from 'figlet'; // FONT
import chalk from 'chalk'; // COLOR

// MENU
import { select, confirm } from '@inquirer/prompts';

export function displayFiglet(message) {
    console.log(
        chalk.redBright(
            figlet.textSync(message)
        )
    );
}

// MAINMENU
export async function showMenu() {
    const choice = await select({
        message: "Choose an option: ",
        choices: [
            { name: "PLAY", value: "p" },
            { name: "HIGHSCORE", value: "h" },
            { name: "EXIT", value: "e" }
        ]
    });

    return choice;
}

// GO BACK FROM HIGHSCORE-LIST
export async function goBack() {
    const newChoice = await confirm({
        message: 'Go back to menu?'
    });

    return newChoice;
}

// SUBJECT MENU
export async function chooseSubject() {
    const subject = await select({
        message: "Choose an option: ",
        choices: [
            { name: "- HTTP Status Codes", value: "status" },
            { name: "- PHP", value: "php" },
            { name: "- Laravel", value: "laravel" },
            { name: "- Node", value: "node" },
            { name: "- C#", value: "csharp" },
            { name: "- SQLite", value: "sqlite" },
            { name: "- HTML & CSS", value: "html-css" },
            { name: "- Javascript", value: "javascript" }
        ]
    });

    return subject;
}