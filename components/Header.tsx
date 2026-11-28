import { Suspense } from 'react';
import Link from 'next/link';

import { auth } from '@/auth';
import CurrentDate from './CurrentDate';
import NavLinks from './NavLinks';
import { SignOutButton } from './sign-out-button';

export default async function Header() {
    const session = await auth();
    const isLoggedIn = !!session?.user;

    return (
        <>
            <header className="border-b border-stone-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <p className="text-sm font-medium uppercase tracking-widest text-amber-800">
                            Sacrament Meeting Planner
                        </p>

                        <p className="text-2xl font-bold text-stone-900">
                            Ward Meeting Programs
                        </p>

                        <p className="text-sm text-stone-500">
                            Barbosa Branch
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <p className="text-sm text-stone-600">
                            <CurrentDate />
                        </p>

                        {isLoggedIn ? (
                            <SignOutButton />
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800"
                            >
                                Admin Login
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <Suspense
                fallback={
                    <div
                        className="min-h-12 border-b border-stone-200 bg-stone-50"
                        aria-hidden="true"
                    />
                }
            >
                <NavLinks />
            </Suspense>
        </>
    );
}
