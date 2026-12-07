import { db } from "#lib/mongodb";
import { ObjectId } from "mongodb";
export type Todo = {
    id: string;
    title: string;
    done: boolean;
    createdAt: string;
};

export const todos = db.collection("todos");

export  function toTodo(d: any): Todo {
    return {
        id: d._id.toString(),
        title: d.title,
        done: d.done,
        createdAt: new Date(d.createdAt).toISOString()
    };
}

export function oid(id: string) {
    return ObjectId.isValid(id) ? new ObjectId(id): null;
}