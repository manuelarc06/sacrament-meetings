import { LoginForm } from '@/components/login-form';

export default function LoginPage() {
    return (
        <main className="flex min-h-[70vh] items-center justify-center px-6 py-12">
            <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">

                <div className="mb-8 text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
                        Sacrament Meeting Planner
                    </p>

                    <h1 className="mt-3 text-3xl font-bold text-stone-900">
                        Administrator Login
                    </h1>

                    <p className="mt-3 text-sm text-stone-600">
                        Sign in to manage sacrament meeting programs.
                    </p>
                </div>

                <LoginForm />

            </div>
        </main>
    );
}