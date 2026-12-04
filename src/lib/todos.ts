import { db } from "$lib/mongodb";
export type Todo = {
    id: string;
    text: string;
    done: boolean;
    createdAt: string;
};

const col = db.collection("todos");

export async function listTodos(userId: string, done = false): Promise<Todo[]> {

}

export async function createTodo(userId: string, text: string) {
    await col.insertOne({ userId, text, done: false, createdAt: new Date() });
}