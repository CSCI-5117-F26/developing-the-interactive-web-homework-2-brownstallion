import { db } from "$lib/mongodb";
export type Todo = {
    id: string;
    text: string;
    done: boolean;
    createdAt: string;
};

const col = db.collection("todos");