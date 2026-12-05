import { redirect } from "@sveltejs/kit";

export function requireUser(locals: App.locals) {
    if (!locals.user) redirect(303, "/");
    return locals.user;
}