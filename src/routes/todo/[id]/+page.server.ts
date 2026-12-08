import { redirect, error, fail } from '@sveltejs/kit';
import { todos, toTodo, oid } from '#lib/todos';

export const load = async ({ params, locals }) => {
    if (!locals.user) redirect(303, "/");
    const id = oid(params.id);
    if (!id) error(404, "Todo not found");
    const doc = await todos.findOne({ _id: id, userId: locals.user.id });
    if (!doc) error(404, "Todo not found");
    return { todo: toTodo(doc) }; 
};

export const actions = {
    save: async ({ request, params, loacls }) => {},
    toggle: async ({ params, locals }) => {},
    delete: async ({ params, locals }) => {}
}

