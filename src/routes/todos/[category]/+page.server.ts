import { redirect, fail, error } from "@sveltejs/kit";
import { todos, toTodo, oid, categoryExists } from "#lib/todos";

export const load = async ({ locals, params }) => {};

export const actions = {};