import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

interface PageProps {
    status?: string | null;
    [key: string]: unknown;
}

const inputClass =
    'w-full rounded-xl border border-white/12 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/25';

export default function ContactMe() {
    const { status } = usePage<PageProps>().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        message: '',
        website: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <div className="mx-auto max-w-xl p-4 text-sm text-slate-200 sm:p-5">
            <h2 className="text-xl font-semibold text-white">Hubungi Saya</h2>
            <p className="mt-1 text-slate-400">Punya pertanyaan atau kerjasama? kirim sebuah pesan ke saya?</p>

            {typeof status === 'string' && status.length > 0 && (
                <div
                    role="status"
                    className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-sm text-emerald-200"
                >
                    {status}
                </div>
            )}

            <form onSubmit={submit} noValidate className="mt-5 flex flex-col gap-4">
                <div aria-hidden="true" className="hidden">
                    <label htmlFor="contact-website">Website</label>
                    <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={data.website}
                        onChange={(event) => setData('website', event.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Nama
                    </label>
                    <input
                        id="contact-name"
                        type="text"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        className={inputClass}
                        autoComplete="name"
                        required
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Email
                    </label>
                    <input
                        id="contact-email"
                        type="email"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        className={inputClass}
                        autoComplete="email"
                        required
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Pesan
                    </label>
                    <textarea
                        id="contact-message"
                        rows={5}
                        value={data.message}
                        onChange={(event) => setData('message', event.target.value)}
                        className={inputClass}
                        required
                    />
                    {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-xl bg-[#3b6bff] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#4d7aff] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? 'Sending...' : 'Send message'}
                    </button>
                </div>
            </form>
        </div>
    );
}
