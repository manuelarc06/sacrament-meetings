
import { signOut } from '@/auth';

export function SignOutButton() {
    return (
        <form
            action={async () => {
                'use server';

                await signOut({
                    redirectTo: '/',
                });
            }}
        >
            <button
                type="submit"
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
            >
                Sign Out
            </button>
        </form>
    );
}
