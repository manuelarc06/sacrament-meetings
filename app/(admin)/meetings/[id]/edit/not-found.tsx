
import Link from 'next/link';

export default function MeetingNotFound() {
    return (
        <main className="mx-auto mt-16 max-w-xl px-6 py-12 text-center">
            <h1 className="text-3xl font-bold text-stone-900">
                Meeting Not Found
            </h1>

            <p className="mt-4 text-stone-600">
                The meeting you are trying to edit does not exist.
                It may have been deleted or the ID may be incorrect.
            </p>

            <Link
                href="/meetings"
                className="mt-6 inline-flex rounded-lg bg-amber-700 px-5 py-3 font-semibold text-white hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
            >
                Back to Meetings
            </Link>
        </main>
    );
}
