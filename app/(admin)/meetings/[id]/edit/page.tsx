
import { Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';

import { getMeetingById } from '@/lib/meetings-db';
import EditMeetingForm from './edit-meeting-form';

async function EditMeetingContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const { id } = await params;
    const meetingId = Number(id);

    if (!Number.isSafeInteger(meetingId) || meetingId <= 0) {
        notFound();
    }

    const meeting = await getMeetingById(meetingId);

    if (!meeting) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-4xl px-6 py-12">
            <header className="mb-8">
                <p className="font-semibold uppercase tracking-widest text-amber-700">
                    Meeting Management
                </p>

                <h1 className="mt-2 text-3xl font-bold text-stone-900">
                    Edit Sacrament Meeting
                </h1>

                <p className="mt-3 text-stone-600">
                    Update the meeting information, hymns, prayers, and speakers.
                </p>
            </header>

            <EditMeetingForm meeting={meeting} />
        </main>
    );
}

export default function EditMeetingPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto max-w-4xl px-6 py-12">
                    <p className="text-stone-600">
                        Loading meeting information...
                    </p>
                </main>
            }
        >
            <EditMeetingContent params={params} />
        </Suspense>
    );
}
