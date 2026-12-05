import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = ({ locals }) => {
    if (!locals.user) redirect(303, "/");
    return { user: { name: locals.user.name, email: locals.user.email }};
};