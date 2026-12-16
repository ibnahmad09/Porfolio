import { router } from '@inertiajs/react';

import AdminLayout from '../../layouts/AdminLayout';

interface ContactMessageItem {
    id: number;
    name: string;
    email: string;
    message: string;
    read_at: string | null;
    created_at: string;
}

export default function Messages({ messages }: { messages: ContactMessageItem[] }) {
    function toggleRead(item: ContactMessageItem) {
        router.patch(`/admin/messages/${item.id}`, {}, { preserveScroll: true });
    }

    function handleDelete(item: ContactMessageItem) {
        if (!window.confirm(`Hapus pesan dari "${item.name}"?`)) {
            return;
        }
        router.delete(`/admin/messages/${item.id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Pesan Masuk">
            <section className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="mb-4 text-base font-semibold text-slate-900">
                    Semua Pesan Contact Me ({messages.length})
                </h2>

                {messages.length === 0 ? (
                    <p className="text-sm text-slate-500">Belum ada pesan yang masuk.</p>
                ) : (
                    <div className="flex flex-col gap-3">
                        {messages.map((item) => (
                            <div
                                key={item.id}
                                className={[
                                    'rounded-md border p-4',
                                    item.read_at
                                        ? 'border-slate-200 bg-white'
                                        : 'border-sky-200 bg-sky-50/40',
                                ].join(' ')}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">
                                            {item.name}{' '}
                                            <a
                                                href={`mailto:${item.email}`}
                                                className="font-normal text-sky-600 hover:underline"
                                            >
                                                {item.email}
                                            </a>
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-400">{item.created_at}</p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {!item.read_at && (
                                            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                                                Belum dibaca
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => toggleRead(item)}
                                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                        >
                                            {item.read_at ? 'Tandai Belum Dibaca' : 'Tandai Dibaca'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(item)}
                                            className="rounded-md border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>

                                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                                    {item.message}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </AdminLayout>
    );
}
