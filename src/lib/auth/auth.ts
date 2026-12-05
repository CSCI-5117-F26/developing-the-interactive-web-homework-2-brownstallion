import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getRequestEvent } from "$app/server";
import {
    BETTER_AUTH_SECRET,
    BETTER_AUTH_URL,
    GITHUB_CLIENT_ID,
    GITHUB_CLIENT_SECRET
} from "$app/env/private";
import { client, db } from "#lib/mongodb";
import { sveltekitCookies } from "better-auth/svelte-kit";

export const auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    advanced: {
        database: { joins: true }
    },
    plugins: [sveltekitCookies(getRequestEvent)],
    socialProviders: {
        github: {
            clientId: GITHUB_CLIENT_ID,
            clientSecret: GITHUB_CLIENT_SECRET
        }
    }
});