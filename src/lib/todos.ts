import { db } from "#lib/mongodb";
export type Todo = {
    id: string;
    text: string;
    done: boolean;
    createdAt: string;
};

const col = db.collection("todos");

export async function listTodos(userId: string, done = false): Promise<Todo[]> {
    const docs = await col.find({ userId, done }).sort({ createdAt: -1 }).toArray();
    return docs.map((d) => ({
        id: d._id.toString(),
        text: d.text as string,
        done: d.done as boolean,
        createdAt: (d.createdAt as Date).toISOString()
    }));
}

export async function createTodo(userId: string, text: string) {
    await col.insertOne({ userId, text, done: false, createdAt: new Date() });
}