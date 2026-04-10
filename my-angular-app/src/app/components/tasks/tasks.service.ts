import { Injectable } from "@angular/core";
import { TaskType } from "../../models/tasks.model";

@Injectable({providedIn: 'root'})
export class TasksService {
    private tasks: TaskType[];

    constructor() {
        const tasks = localStorage.getItem('tasks');
        this.tasks = tasks ? JSON.parse(tasks) : [];
    }

    getTasks(userId: string) {
        return this.tasks.filter((task) => task.userId === userId)!;
    }

    addTask(task: TaskType, userId: string) {
        this.tasks.push({...task, id: 't' + (this.tasks.length + 1),userId: userId});
        this.saveTasks();
    }

    completeTask(id: string) {
        this.tasks = this.tasks.filter((task) => task.id !== id)!;
        this.saveTasks();
    }
    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks))
    }
}