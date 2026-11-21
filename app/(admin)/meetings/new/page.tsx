
import Link from 'next/link';
import CreateMeetingForm from './create-meeting-form';

export default function NewMeetingPage() {
    return (
        <main className="mx-auto max-w-4xl px-6 py-12">
            <header className="mb-8">
                <p className="font-semibold uppercase tracking-widest text-amber-700">
                    Administration
                </p>

                <h1 className="mt-2 text-3xl font-bold text-stone-900">
                    Create Sacrament Meeting
                </h1>

                <p className="mt-3 text-stone-600">
                    Enter the details for the new sacrament meeting.
                </p>
            </header>

            <CreateMeetingForm />

            <div className="mt-6">
                <Link
                    href="/meetings"
                    className="font-medium text-amber-800 underline hover:text-amber-900"
                >
                    Cancel and return to meetings
                </Link>
            </div>
        </main>
    );
}
