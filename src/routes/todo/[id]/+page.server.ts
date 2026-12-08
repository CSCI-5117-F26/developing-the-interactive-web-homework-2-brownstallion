import { redirect, error, fail } from '@sveltejs/kit';
import { todos, toTodo, oid, listCategories, categoryExists } from '#lib/todos';

export const load = async ({ params, locals }) => {
    if (!locals.user) redirect(303, "/");
    const id = oid(params.id);
    if (!id) error(404, "Todo not found");
    const doc = await todos.findOne({ _id: id, userId: locals.user.id });
    if (!doc) error(404, "Todo not found");
    const categories = await listCategories(locals.user.id);
    const todo = toTodo(doc);
    if (todo.category && !categories.some((c) => c.name === todo.category)) {
        todo.category = null;
    }
    return { todo, categories }; 
};

export const actions = {
    save: async ({ request, params, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(params.id);
        if (!id) error(404, "Todo not found");
        const title = String((await request.formData()).get("title") ?? "").trim();
        if (!title) return fail(400, { error: "Title is required" });
        await todos.updateOne({ _id: id, userId: locals.user.id }, { $set: { title } });
    },
    setCategory: async ({ request, params, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(params.id);
        if (!id) error(404, "Todo not found");
        const name = String((await request.formData()).get("category") ?? "");
        if (name && !(await categoryExists(locals.user.id, name))) {
            return fail(400, { categoryError: "Category does not exist" });
        }
        await todos.updateOne(
            { _id: id, userId: locals.user.id },
            { $set: { category: name || null } }
        );
    },
    toggle: async ({ params, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(params.id);
        if (!id) error(404, "Todo not found");
        const doc = await todos.findOne({ _id: id, userId: locals.user.id });
        if (!doc) error(404, "Todo not found");
        await todos.updateOne({ _id: id }, { $set: { done: !doc.done } });
    },
    delete: async ({ params, locals }) => {
        if (!locals.user) redirect(303, "/");
        const id = oid(params.id);
        if (id) await todos.deleteOne({ _id: id, userId: locals.user.id });
        redirect(303, "/todos");
    }
};

