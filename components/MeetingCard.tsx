
import Link from 'next/link';
import { auth } from '@/auth';

import type { SacramentMeeting } from '@/lib/types';
import {
    formatMeetingDate,
    meetingTypeLabels,
} from '@/lib/format';

import { deleteMeeting } from '@/lib/actions';

interface MeetingCardProps {
    meeting: SacramentMeeting;
}

export default async function MeetingCard({
    meeting,
}: MeetingCardProps) {
    const session = await auth();
    const isAdmin = !!session?.user;

    const formattedDate = formatMeetingDate(meeting.date);
    const meetingType = meetingTypeLabels[meeting.meetingType];

    return (
        <article className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">

            <div className="mb-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    {meetingType}
                </span>

                <span className="text-sm text-stone-500">
                    #{meeting.id}
                </span>
            </div>

            <h2 className="text-xl font-bold text-stone-900">
                {formattedDate}
            </h2>

            <div className="mt-4 space-y-2 text-sm text-stone-600">
                <p>
                    <strong>Presiding:</strong> {meeting.presiding}
                </p>

                <p>
                    <strong>Conducting:</strong> {meeting.conducting}
                </p>

                <p>
                    <strong>Speakers and musical numbers:</strong>{' '}
                    {meeting.speakers.length}
                </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">

                {/* Visible to everyone */}
                <Link
                    href={`/meetings/${meeting.id}`}
                    className="rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800"
                >
                    View Details
                </Link>

                {/* Only visible to administrators */}
                {isAdmin && (
                    <>
                        <Link
                            href={`/meetings/${meeting.id}/edit`}
                            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100"
                        >
                            Edit
                        </Link>

                        <form
                            action={deleteMeeting.bind(null, meeting.id)}
                        >
                            <button
                                type="submit"
                                className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                            >
                                Delete
                            </button>
                        </form>
                    </>
                )}

            </div>
        </article>
    );
}
