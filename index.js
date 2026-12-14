import chalk from 'chalk'
import inquirer from 'inquirer'
import db from './db.js'
import { type } from 'node:os';
import Table from 'cli-table3'

//helper functions 

function getTasks() {
    return db.prepare('SELECT * FROM tasks').all();
}

function addTask(task, description = null) {
    return db
        .prepare('INSERT INTO tasks (task, description) VALUES (?, ?)')
        .run(task, description);
}

function updateTask(id, task, description = null) {
    return db
        .prepare('UPDATE tasks SET task =? , description = ? WHERE id =?')
        .run(task, description, id);
}

function CompleteTask(id) {
    return db.prepare('UPDATE tasks SET completed = 1 WHERE id = ? ').run(id);
}

function DeleteTask(id) {
    return db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
}

const mainMenu = async () => {
    console.clear();
    console.log(chalk.bgBlue.white.bold(' TERMINAL TODO APP \n'));

    displayMenu();

    const { action } = await inquirer.prompt([
        {
            type: 'select',
            name: 'action',
            message: 'What would you like to do?',
            choices: [
                'Add a task',
                'Update a task',
                'Mark task as done',
                'Delete a task',
                'List all pending tasks',
                'List all done tasks',
                'Exit'
            ]
        }
    ]);
    switch (action) {
        case 'Add a task':
            await prepareAddTask();
            break;

        case 'Mark task as done':
            await prepareCompleteTask();
            break;

        case 'Delete a task':
            await prepareDeleteTask();
            break;

        case 'Update a task':
            await prepareUpdateTask();
            break;

        case 'List all done tasks':
            await prepareDoneTask();
            break;

        case 'List all pending tasks':
            await prepareUndoneTask();
            break;

        case 'Exit':
            console.log(chalk.bgGreen.white.bold(' SUCCESSFULLY EXITED! \n '));
            process.exit(0);
    }
}

const displayMenu = () => {
    const tasks = getTasks();

    if (tasks.length === 0) {
        console.log(chalk.bgYellow.white.bold('No task pending. You are all caught up!'))
        return;
    }

    const table = new Table({
        head: [chalk.cyan('ID'), chalk.cyan('TASK'), chalk.cyan('DESCRIPTION'), chalk.cyan('STATUS')],
        colWidths: [5, 40, 40, 15]
    })

    tasks.forEach(task => {
        const status = task.completed ? chalk.green('Done') : chalk.red('Pending');
        const taskText = task.completed ? chalk.gray.strikethrough(task.task) : task.task;
        const taskDesc = task.description
            ? (task.completed ? chalk.gray.strikethrough(task.description) : task.description)
            : chalk.gray('-');

        table.push([task.id, taskText, taskDesc, status]);
    });



    console.log(`\n${table.toString()}\n`);

}

//add task function

const prepareAddTask = async () => {
    const { task } = await inquirer.prompt([
        {
            type: 'input',
            name: 'task',
            message: 'Enter your Task: ',
            validate: input => input.trim().length > 0 ? true : 'Task cannot be empty!'
        }
    ])

    const { description } = await inquirer.prompt([
        {
            type: 'input',
            name: 'description',
            message: 'Brief description about your task: (optional)',
        }
    ])

    addTask(task, description);

    console.log(chalk.green('Task added successfully! '))

    setTimeout(mainMenu, 1000);
}

//update task function

const prepareUpdateTask = async () => {
    const tasks = getTasks();
    if (tasks.length === 0) {
        console.log(chalk.yellow('No pending task to update'));
        setTimeout(mainMenu, 1000);
        return;
    }

    const { selectedTask } = await inquirer.prompt([
        {
            type: 'select',
            name: 'selectedTask',
            message: 'select a task to update',
            choices: tasks.map((task) => ({ name: task.task, value: task })),
        },
    ]);

    const { task } = await inquirer.prompt([
        {
            type: 'input',
            name: 'task',
            message: 'Enter your Task: ',
            validate: input => input.trim().length > 0 ? true : 'Task cannot be empty!'
        }
    ])

    const { description } = await inquirer.prompt([
        {
            type: 'input',
            name: 'description',
            message: 'Brief description about your task: (optional)',
            default: selectedTask.description ?? ' '
        }
    ]);

    updateTask(selectedTask.id, task, description);
    console.log(chalk.green('Task updated successfully!'));
    setTimeout(mainMenu, 1000);
}

//completetask function

const prepareCompleteTask = async () => {
    const InTasks = getTasks().filter(task => task.completed === 0);

    if (InTasks.length === 0) {
        console.log(chalk.yellow('No Pending task to complete!'));
        setTimeout(mainMenu, 1000);
        return;
    }

    const { id } = await inquirer.prompt([
        {
            type: 'select',
            name: 'id',
            message: 'Select a task to mark as done: ',
            choices: InTasks.map((task) => ({ name: task.task, value: task.id })),
        },
    ]);

    CompleteTask(id);
    console.log(chalk.green('Task successfully marked as done'));
    setTimeout(mainMenu, 1000);
}

//delete function

const prepareDeleteTask = async () => {
    const AllTasks = getTasks();

    if (AllTasks.length == 0) {
        console.log(chalk.yellow('There is no task to delete!'))
        setTimeout(mainMenu, 1000);
        return;
    }

    const { id } = await inquirer.prompt([
        {
            type: 'select',
            name: 'id',
            message: 'Select a task to delete: ',
            choices: AllTasks.map((task => ({ name: task.task, value: task.id })))
        },
    ]);

    DeleteTask(id);
    console.log(chalk.green('Task successfully deleted!'));
    setTimeout(mainMenu, 1000);
    return;
}

//list all done tasks

const prepareDoneTask = async () => {
    const tasks = getTasks().filter((task) => task.completed !== 0);

    if (tasks.length === 0) {
        console.log(chalk.yellow('No task is done yet!'));
        setTimeout(mainMenu, 1000);
        return;
    }

    const table = new Table({
        head: [chalk.cyan('ID'), chalk.cyan('TASK'), chalk.cyan('DESCRIPTION'), chalk.cyan('STATUS')],
        colWidths: [5, 40, 40, 15]
    })

    tasks.forEach(task => {
        const status = task.completed ? chalk.green('Done') : chalk.red('Pending');
        const taskText = task.completed ? chalk.gray.strikethrough(task.task) : task.task;
        const taskDesc = task.description
            ? (task.completed ? chalk.gray.strikethrough(task.description) : task.description)
            : chalk.gray('-');

        table.push([task.id, taskText, taskDesc, status]);
    });



    console.log(`\n${table.toString()}\n`);
    setTimeout(mainMenu, 1000);
}

//list all pending tasks

const prepareUndoneTask = async () => {
    const tasks = getTasks().filter(task => task.completed === 0);
    if (tasks.length === 0) {
        console.log(chalk.yellow('No task is pending, you are all caught up!'));
        setTimeout(mainMenu, 1000);
        return;
    }

    const table = new Table({
        head: [chalk.cyan('ID'), chalk.cyan('TASK'), chalk.cyan('DESCRIPTION'), chalk.cyan('STATUS')],
        colWidths: [5, 40, 40, 15]
    })

    tasks.forEach(task => {
        const status = task.completed ? chalk.green('Done') : chalk.red('Pending');
        const taskText = task.completed ? chalk.gray.strikethrough(task.task) : task.task;
        const taskDesc = task.description
            ? (task.completed ? chalk.gray.strikethrough(task.description) : task.description)
            : chalk.gray('-');

        table.push([task.id, taskText, taskDesc, status]);
    });



    console.log(`\n${table.toString()}\n`);
    setTimeout(mainMenu, 1000);
}


mainMenu();


