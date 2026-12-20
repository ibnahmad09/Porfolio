import { useState, type FormEvent } from 'react';

import { usePortfolio } from '../../types/portfolio';

const inputClass =
    'w-full rounded-xl border border-white/12 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/25';

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactMe() {
    const portfolio = usePortfolio();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<string | null>(null);

    function submit(event: FormEvent) {
        event.preventDefault();
        const nextErrors: FormErrors = {};

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName) {
            nextErrors.name = 'Nama wajib diisi.';
        } else if (trimmedName.length > 80) {
            nextErrors.name = 'Nama maksimal 80 karakter.';
        }

        if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            nextErrors.email = 'Masukkan alamat email yang valid.';
        }

        if (trimmedMessage.length < 10) {
            nextErrors.message = 'Pesan minimal 10 karakter.';
        } else if (trimmedMessage.length > 2000) {
            nextErrors.message = 'Pesan maksimal 2000 karakter.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            setStatus(null);
            return;
        }

        setErrors({});
        const subject = encodeURIComponent(`Pesan Portfolio dari ${trimmedName}`);
        const body = encodeURIComponent(`Nama: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`);
        window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
        setStatus('Aplikasi email dibuka. Jika tidak terbuka otomatis, klik alamat email di bawah.');
    }

    return (
        <div className="mx-auto max-w-xl p-4 text-sm text-slate-200 sm:p-5">
            <h2 className="text-xl font-semibold text-white">Hubungi Saya</h2>
            <p className="mt-1 text-slate-400">Punya pertanyaan atau kerjasama? Kirim pesan langsung ke email saya.</p>

            {status && (
                <div
                    role="status"
                    className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-sm text-emerald-200"
                >
                    {status}
                </div>
            )}

            <form onSubmit={submit} noValidate className="mt-5 flex flex-col gap-4">
                <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Nama
                    </label>
                    <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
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
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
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
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        className={inputClass}
                        required
                    />
                    {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                        type="submit"
                        className="rounded-xl bg-[#3b6bff] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#4d7aff]"
                    >
                        Kirim lewat Email
                    </button>
                    {portfolio.email && (
                        <a
                            href={`mailto:${portfolio.email}`}
                            className="text-xs text-blue-300 underline-offset-2 hover:underline"
                        >
                            {portfolio.email}
                        </a>
                    )}
                </div>
            </form>
        </div>
    );
}
