import { Link, router, usePage } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';

import logoLight from '../assets/base/logo-light.ico';

interface SharedProps {
    status?: string | null;
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
        } | null;
    };
    [key: string]: unknown;
}

const navItems = [
    { label: 'Dashboard', href: '/admin' },
    { label: 'Profil & About Me', href: '/admin/profile' },
    { label: 'Projects', href: '/admin/projects' },
    { label: 'Experience', href: '/admin/experiences' },
    { label: 'Education', href: '/admin/educations' },
    { label: 'Skills', href: '/admin/skills' },
    { label: 'Pesan Masuk', href: '/admin/messages' },
];

export default function AdminLayout({ title, children }: { title: string; children: ReactNode }) {
    const page = usePage<SharedProps>();
    const { status, auth } = page.props;
    const currentUrl = page.url.split('?')[0];
    const [menuOpen, setMenuOpen] = useState(false);

    function handleLogout() {
        router.post('/admin/logout');
    }

    return (
        <div className="min-h-dvh bg-slate-50 text-slate-900">
            <div className="flex min-h-dvh">
                <aside
                    className={[
                        'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0',
                        menuOpen ? 'translate-x-0' : '-translate-x-full',
                    ].join(' ')}
                >
                    <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                        <Link href="/admin" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-900">
                            <img src={logoLight} alt="Logo" className="h-8 w-8 rounded-lg object-contain" />
                            <span>Portfolio Admin</span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
                            aria-label="Tutup menu"
                        >
                            ✕
                        </button>
                    </div>

                    <nav className="flex-1 overflow-y-auto p-3">
                        <ul className="flex flex-col gap-1">
                            {navItems.map((item) => {
                                const active =
                                    item.href === '/admin'
                                        ? currentUrl === '/admin'
                                        : currentUrl.startsWith(item.href);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={[
                                                'block rounded-md px-3 py-2 text-sm font-medium transition',
                                                active
                                                    ? 'bg-sky-600 text-white'
                                                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900',
                                            ].join(' ')}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="border-t border-slate-200 p-4">
                        <a
                            href="/"
                            target="_blank"
                            rel="noreferrer"
                            className="mb-3 block rounded-md border border-slate-200 px-3 py-2 text-center text-xs font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                            Lihat Website Utama ↗
                        </a>
                        {auth?.user && (
                            <div className="mb-3 truncate text-xs text-slate-500">
                                <p className="truncate font-medium text-slate-800">{auth.user.name}</p>
                                <p className="truncate">{auth.user.email}</p>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full rounded-md bg-slate-900 px-3 py-2 text-xs font-medium text-white transition hover:bg-slate-800"
                        >
                            Keluar
                        </button>
                    </div>
                </aside>

                {menuOpen && (
                    <div
                        className="fixed inset-0 z-30 bg-black/30 lg:hidden"
                        onClick={() => setMenuOpen(false)}
                    />
                )}

                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMenuOpen(true)}
                                className="rounded-md border border-slate-200 px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100 lg:hidden"
                                aria-label="Buka menu"
                            >
                                ☰
                            </button>
                            <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
                        </div>
                        <a
                            href="/"
                            target="_blank"
                            rel="noreferrer"
                            className="hidden text-xs font-medium text-sky-700 hover:underline sm:inline"
                        >
                            Buka Portofolio ↗
                        </a>
                    </header>

                    <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
                        {typeof status === 'string' && status.length > 0 && (
                            <div
                                role="status"
                                className="mb-5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                            >
                                {status}
                            </div>
                        )}
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
