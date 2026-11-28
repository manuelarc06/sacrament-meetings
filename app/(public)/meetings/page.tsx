
import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';

import { auth } from '@/auth';

import MeetingCard from '@/components/MeetingCard';
import MeetingSearch from '@/components/MeetingSearch';
import Pagination from '@/components/Pagination';

import {
    getMeetings,
    getMeetingsTotalPages,
} from '@/lib/meetings-db';

export const metadata: Metadata = {
    title: 'All Meetings | Sacrament Meeting Planner',
    description:
        'Browse current and past sacrament meeting programs, agendas, speakers, and hymns.',
};

type MeetingsSearchParams = {
    query?: string;
    page?: string;
    date?: string;
};

async function MeetingsList(props: {
    searchParams?: Promise<MeetingsSearchParams>;
}) {
    const searchParams = await props.searchParams;

    const query = searchParams?.query ?? '';
    const date = searchParams?.date ?? null;

    const currentPage = Math.max(
        1,
        Number(searchParams?.page) || 1
    );

    const [meetings, totalPages] = await Promise.all([
        getMeetings(query, currentPage, date),
        getMeetingsTotalPages(query, date),
    ]);

    if (meetings.length === 0) {
        return (
            <p className="text-stone-600">
                No meetings found.
            </p>
        );
    }

    return (
        <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {meetings.map((meeting) => (
                    <MeetingCard
                        key={meeting.id}
                        meeting={meeting}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <Pagination totalPages={totalPages} />
            )}
        </>
    );
}

export default async function MeetingsPage(props: {
    searchParams?: Promise<MeetingsSearchParams>;
}) {
    // Check administrator session
    const session = await auth();
    const isAdmin = !!session?.user;

    return (
        <div className="mx-auto min-h-[60vh] w-full max-w-6xl px-6 py-12">

            <header className="mb-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        <p className="font-semibold uppercase tracking-widest text-amber-700">
                            Meeting Records
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-stone-900">
                            All Sacrament Meetings
                        </h1>

                        <p className="mt-3 text-stone-600">
                            Browse current and past meeting programs.
                        </p>
                    </div>

                    {/* Only administrators can create meetings */}
                    {isAdmin && (
                        <Link
                            href="/meetings/new"
                            className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800"
                        >
                            + New Meeting
                        </Link>
                    )}

                </div>
            </header>

            <Suspense
                fallback={
                    <p className="mb-8 text-stone-600">
                        Loading search...
                    </p>
                }
            >
                <MeetingSearch />
            </Suspense>

            <Suspense
                fallback={
                    <p className="text-stone-600">
                        Loading meetings...
                    </p>
                }
            >
                <MeetingsList searchParams={props.searchParams} />
            </Suspense>

        </div>
    );
}
