import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import logoLight from '../../assets/base/logo-light.ico';

const inputClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post('/admin/login');
    }

    return (
        <div className="flex min-h-dvh items-center justify-center bg-slate-100 px-4 py-12">
            <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                    <img src={logoLight} alt="Logo" className="h-11 w-11 rounded-xl object-contain" />
                    <div>
                        <h1 className="text-xl font-semibold text-slate-900">Admin Login</h1>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Masuk untuk mengelola konten website portofolio Anda.
                        </p>
                    </div>
                </div>

                <form onSubmit={submit} className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="email" className="mb-1 block text-xs font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            autoComplete="username"
                            required
                            className={inputClass}
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-1 block text-xs font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            autoComplete="current-password"
                            required
                            className={inputClass}
                        />
                        {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                    </div>

                    <label className="flex items-center gap-2 text-sm text-slate-600">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                        />
                        Ingat saya
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-1 w-full rounded-md bg-sky-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? 'Memproses...' : 'Masuk ke Dashboard'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <a href="/" className="text-xs font-medium text-slate-500 hover:text-slate-800">
                        ← Kembali ke halaman utama
                    </a>
                </div>
            </div>
        </div>
    );
}
