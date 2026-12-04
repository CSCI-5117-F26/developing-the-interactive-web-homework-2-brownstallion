import { auth } from '$lib/auth/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/environment';

export const handle = ({ event, resolve }) =>
  svelteKitHandler({ event, resolve, auth, building });