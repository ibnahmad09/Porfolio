import { router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

import AdminLayout from '../../layouts/AdminLayout';

interface EducationItem {
    id: number;
    institute_name: string;
    degree: string;
    year: string;
    sort_order: number;
}

const inputClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20';

export default function Educations({ educations }: { educations: EducationItem[] }) {
    const [editing, setEditing] = useState<EducationItem | null>(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        institute_name: '',
        degree: '',
        year: '',
        sort_order: educations.length + 1,
    });

    function startCreate() {
        setEditing(null);
        clearErrors();
        setData({
            institute_name: '',
            degree: '',
            year: '',
            sort_order: educations.length + 1,
        });
    }

    function startEdit(item: EducationItem) {
        setEditing(item);
        clearErrors();
        setData({
            institute_name: item.institute_name,
            degree: item.degree,
            year: item.year,
            sort_order: item.sort_order,
        });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setEditing(null);
                reset();
                setData('sort_order', educations.length + 1);
            },
        };
        if (editing) {
            put(`/admin/educations/${editing.id}`, options);
        } else {
            post('/admin/educations', options);
        }
    }

    function handleDelete(item: EducationItem) {
        if (!window.confirm(`Hapus pendidikan "${item.institute_name}"?`)) {
            return;
        }
        router.delete(`/admin/educations/${item.id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Kelola Education">
            <div className="flex flex-col gap-6">
                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-base font-semibold text-slate-900">
                        {editing ? 'Edit Pendidikan' : 'Tambah Pendidikan Baru'}
                    </h2>

                    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="mb-1 block text-xs font-medium text-slate-700">Nama Institusi *</label>
                            <input
                                type="text"
                                value={data.institute_name}
                                onChange={(e) => setData('institute_name', e.target.value)}
                                required
                                className={inputClass}
                            />
                            {errors.institute_name && (
                                <p className="mt-1 text-xs text-red-600">{errors.institute_name}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Gelar / Jurusan *</label>
                            <input
                                type="text"
                                value={data.degree}
                                onChange={(e) => setData('degree', e.target.value)}
                                required
                                className={inputClass}
                            />
                            {errors.degree && <p className="mt-1 text-xs text-red-600">{errors.degree}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700">Tahun *</label>
                                <input
                                    type="text"
                                    value={data.year}
                                    onChange={(e) => setData('year', e.target.value)}
                                    placeholder="2021 - 2025"
                                    required
                                    className={inputClass}
                                />
                                {errors.year && <p className="mt-1 text-xs text-red-600">{errors.year}</p>}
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
                        </div>

                        <div className="flex justify-end gap-2 sm:col-span-2">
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
                                {editing ? 'Simpan Perubahan' : 'Tambah Pendidikan'}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-base font-semibold text-slate-900">
                        Daftar Pendidikan ({educations.length})
                    </h2>
                    <div className="divide-y divide-slate-100">
                        {educations.map((item) => (
                            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                                <div>
                                    <p className="font-medium text-slate-900">{item.institute_name}</p>
                                    <p className="text-xs text-slate-500">
                                        {item.degree} • {item.year} • Urutan #{item.sort_order}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => startEdit(item)}
                                        className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(item)}
                                        className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
