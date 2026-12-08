import { db } from "#lib/mongodb";
import { ObjectId } from "mongodb";

export type Todo = {
    id: string;
    title: string;
    done: boolean;
    createdAt: string;
    category: string | null;
};

export type Category = {
    id: string;
    name: string;
};

export const todos = db.collection("todos");
export const categories = db.collection("categories");

export  function toTodo(d: any): Todo {
    return {
        id: d._id.toString(),
        title: d.title,
        done: d.done,
        createdAt: new Date(d.createdAt).toISOString(),
        category: d.category ?? null
    };
}

export function toCategory(d: any): Category {
    return { id: d._id.toString(), name: d.name };
}

export async function listCategories(userId: string): Promise<Category[]> {
    const docs = await categories.find({ userId }).sort({ name: 1 }).toArray();
    return docs.map(toCategory);
}

export async function categoryExists(userId: string, name: string) {
    return (await categories.findOne({ userId, name })) !== null;
}

export function oid(id: string) {
    return ObjectId.isValid(id) ? new ObjectId(id): null;
}