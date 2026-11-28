
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

import { authConfig } from './auth.config';

export const { auth, handlers, signIn, signOut } = NextAuth({
    ...authConfig,

    providers: [
        Credentials({
            credentials: {
                email: {
                    label: 'Email',
                    type: 'email',
                },
                password: {
                    label: 'Password',
                    type: 'password',
                },
            },

            async authorize(credentials) {
                const parsed = z
                    .object({
                        email: z.string().email(),
                        password: z.string().min(1),
                    })
                    .safeParse(credentials);

                if (!parsed.success) {
                    return null;
                }

                const { email, password } = parsed.data;

                const adminEmail = process.env.ADMIN_EMAIL;
                const encodedHash = process.env.ADMIN_PASSWORD_HASH_B64;

                const passwordHash = encodedHash
                    ? Buffer.from(encodedHash, 'base64').toString('utf8')
                    : undefined;

                if (!adminEmail || !passwordHash) {
                    throw new Error(
                        'Admin credentials are not configured.'
                    );
                }

                if (
                    email.trim().toLowerCase() !==
                    adminEmail.trim().toLowerCase()
                ) {
                    return null;
                }

                const passwordMatches = await bcrypt.compare(
                    password,
                    passwordHash
                );

                if (!passwordMatches) {
                    return null;
                }

                return {
                    id: 'ward-admin',
                    name: 'Ward Administrator',
                    email: adminEmail,
                };
            },
        }),
    ],
});
