import {redirect} from "@sveltejs/kit";
import { todos, toTodo, oid } from "#lib/todos";

export const load = async ({ locals }) => {};

export const actions = {
    undo: async ({ request, locals }) => {},
    delete: async ({ request, locals }) => {}
};