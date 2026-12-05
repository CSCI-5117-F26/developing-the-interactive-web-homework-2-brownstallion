import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = ({ locals }) => {
    if (locals.user) {
        return { 
            user: { 
                name: locals.user.name, 
                email: locals.user.email 
            }
        };
    }
    return { user: null };
};