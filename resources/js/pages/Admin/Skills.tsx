import { router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

import AdminLayout from '../../layouts/AdminLayout';

interface SkillGroupItem {
    id: number;
    name: string;
    values: string[];
    sortOrder: number;
}

const inputClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20';

export default function Skills({ skillGroups }: { skillGroups: SkillGroupItem[] }) {
    const [editing, setEditing] = useState<SkillGroupItem | null>(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        values: '',
        sort_order: skillGroups.length + 1,
    });

    function startCreate() {
        setEditing(null);
        clearErrors();
        setData({
            name: '',
            values: '',
            sort_order: skillGroups.length + 1,
        });
    }

    function startEdit(group: SkillGroupItem) {
        setEditing(group);
        clearErrors();
        setData({
            name: group.name,
            values: group.values.join(', '),
            sort_order: group.sortOrder,
        });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setEditing(null);
                reset();
                setData('sort_order', skillGroups.length + 1);
            },
        };
        if (editing) {
            put(`/admin/skills/${editing.id}`, options);
        } else {
            post('/admin/skills', options);
        }
    }

    function handleDelete(group: SkillGroupItem) {
        if (!window.confirm(`Hapus kategori skill "${group.name}"?`)) {
            return;
        }
        router.delete(`/admin/skills/${group.id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Kelola Skills">
            <div className="flex flex-col gap-6">
                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-base font-semibold text-slate-900">
                        {editing ? 'Edit Kategori Keahlian' : 'Tambah Kategori Keahlian'}
                    </h2>

                    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-4">
                        <div className="sm:col-span-3">
                            <label className="mb-1 block text-xs font-medium text-slate-700">Nama Kategori *</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Keahlian Bahasa Pemrograman & Framework"
                                required
                                className={inputClass}
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Urutan</label>
                            <input
                                type="number"
                                value={data.sort_order}
                                onChange={(e) => setData('sort_order', Number(e.target.value) || 0)}
                                className={inputClass}
                            />
                        </div>

                        <div className="sm:col-span-4">
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                                Daftar Skill (pisahkan dengan koma) *
                            </label>
                            <textarea
                                rows={2}
                                value={data.values}
                                onChange={(e) => setData('values', e.target.value)}
                                placeholder="Next.js, JavaScript, Laravel, Figma"
                                required
                                className={inputClass}
                            />
                            {errors.values && <p className="mt-1 text-xs text-red-600">{errors.values}</p>}
                        </div>

                        <div className="flex justify-end gap-2 sm:col-span-4">
                            {editing && (
                                <button
                                    type="button"
                                    onClick={startCreate}
                                    className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                            )}
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-sky-600 px-5 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-60"
                            >
                                {editing ? 'Simpan Perubahan' : 'Tambah Kategori'}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-base font-semibold text-slate-900">
                        Daftar Kategori Keahlian ({skillGroups.length})
                    </h2>
                    <div className="flex flex-col gap-4">
                        {skillGroups.map((group) => (
                            <div key={group.id} className="rounded-md border border-slate-200 p-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <p className="font-medium text-slate-900">
                                        {group.name}{' '}
                                        <span className="text-xs font-normal text-slate-400">#{group.sortOrder}</span>
                                    </p>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => startEdit(group)}
                                            className="rounded-md border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(group)}
                                            className="rounded-md border border-red-200 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {group.values.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
