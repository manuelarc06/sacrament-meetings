
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },

    session: {
        strategy: 'jwt',
    },

    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;

            const isAdminRoute =
                nextUrl.pathname.startsWith('/meetings/new') ||
                /^\/meetings\/[^/]+\/edit(?:\/|$)/.test(
                    nextUrl.pathname
                );

            if (isAdminRoute && !isLoggedIn) {
                return false;
            }

            if (
                nextUrl.pathname === '/login' &&
                isLoggedIn
            ) {
                return Response.redirect(
                    new URL('/meetings', nextUrl)
                );
            }

            return true;
        },
    },

    providers: [],
} satisfies NextAuthConfig;
