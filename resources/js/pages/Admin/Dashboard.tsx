import { Link } from '@inertiajs/react';

import AdminLayout from '../../layouts/AdminLayout';

interface Stats {
    projects: number;
    experiences: number;
    educations: number;
    skillGroups: number;
    unreadMessages: number;
    totalMessages: number;
}

interface Message {
    id: number;
    name: string;
    email: string;
    message: string;
    read_at: string | null;
    created_at: string;
}

export default function Dashboard({
    stats,
    recentMessages,
}: {
    stats: Stats;
    recentMessages: Message[];
}) {
    const cards = [
        { label: 'Projects', value: stats.projects, href: '/admin/projects' },
        { label: 'Experience', value: stats.experiences, href: '/admin/experiences' },
        { label: 'Education', value: stats.educations, href: '/admin/educations' },
        { label: 'Skill Groups', value: stats.skillGroups, href: '/admin/skills' },
        {
            label: 'Pesan Belum Dibaca',
            value: stats.unreadMessages,
            sub: `dari ${stats.totalMessages} pesan`,
            href: '/admin/messages',
        },
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {cards.map((card) => (
                    <Link
                        key={card.label}
                        href={card.href}
                        className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-sky-300 hover:shadow-sm"
                    >
                        <p className="text-xs font-medium text-slate-500">{card.label}</p>
                        <p className="mt-2 text-2xl font-semibold text-slate-900">{card.value}</p>
                        {card.sub && <p className="mt-1 text-xs text-slate-400">{card.sub}</p>}
                    </Link>
                ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-2">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-slate-900">Pesan Masuk Terbaru</h2>
                        <Link href="/admin/messages" className="text-xs font-medium text-sky-600 hover:underline">
                            Lihat semua
                        </Link>
                    </div>

                    {recentMessages.length === 0 ? (
                        <p className="text-sm text-slate-500">Belum ada pesan masuk dari form Contact Me.</p>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {recentMessages.map((msg) => (
                                <div key={msg.id} className="py-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-sm font-medium text-slate-900">
                                            {msg.name}{' '}
                                            <span className="font-normal text-slate-500">({msg.email})</span>
                                        </p>
                                        {!msg.read_at && (
                                            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                                                Baru
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">{msg.message}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-5">
                    <h2 className="mb-4 text-base font-semibold text-slate-900">Akses Cepat</h2>
                    <div className="flex flex-col gap-2">
                        <Link
                            href="/admin/projects"
                            className="rounded-md bg-sky-600 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-sky-700"
                        >
                            + Kelola Projects
                        </Link>
                        <Link
                            href="/admin/profile"
                            className="rounded-md border border-slate-200 px-3 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Edit Profil & About Me
                        </Link>
                        <Link
                            href="/admin/experiences"
                            className="rounded-md border border-slate-200 px-3 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Kelola Experience
                        </Link>
                        <Link
                            href="/admin/skills"
                            className="rounded-md border border-slate-200 px-3 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            Kelola Skills
                        </Link>
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
