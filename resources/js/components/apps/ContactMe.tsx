import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

interface PageProps {
    status?: string | null;
    [key: string]: unknown;
}

const inputClass =
    'w-full rounded-sm border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4]';

export default function ContactMe() {
    const { status } = usePage<PageProps>().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        message: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <div className="mx-auto max-w-xl text-sm text-gray-700">
            <h2 className="text-xl font-semibold text-gray-900">Contact Me</h2>
            <p className="mt-1 text-gray-600">Have a question or want to work together? Send me a message.</p>

            {typeof status === 'string' && status.length > 0 && (
                <div
                    role="status"
                    className="mt-4 rounded-sm border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800"
                >
                    {status}
                </div>
            )}

            <form onSubmit={submit} noValidate className="mt-4 flex flex-col gap-3">
                <div>
                    <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-gray-600">
                        Name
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
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-gray-600">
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
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="contact-message" className="mb-1 block text-xs font-medium text-gray-600">
                        Message
                    </label>
                    <textarea
                        id="contact-message"
                        rows={5}
                        value={data.message}
                        onChange={(event) => setData('message', event.target.value)}
                        className={inputClass}
                        required
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-sm bg-[#0078d4] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#106ebe] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? 'Sending...' : 'Send message'}
                    </button>
                </div>
            </form>
        </div>
    );
}
