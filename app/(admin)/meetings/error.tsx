
'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function MeetingError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Meeting error:', error);
    }, [error]);

    return (
        <main className="mx-auto mt-16 max-w-xl px-6 py-12 text-center">
            <h1 className="text-3xl font-bold text-stone-900">
                Something Went Wrong
            </h1>

            <p className="mt-4 text-stone-600">
                We could not complete your request.
                Please try again later.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-4">
                <button
                    type="button"
                    onClick={reset}
                    className="rounded-lg bg-amber-700 px-5 py-3 font-semibold text-white hover:bg-amber-800"
                >
                    Try Again
                </button>

                <Link
                    href="/meetings"
                    className="rounded-lg border border-stone-300 px-5 py-3 font-semibold text-stone-700 hover:bg-stone-100"
                >
                    Go Back to Meetings
                </Link>
            </div>
        </main>
    );
}
