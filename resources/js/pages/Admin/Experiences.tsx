import { router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

import AdminLayout from '../../layouts/AdminLayout';

interface PositionItem {
    id: number;
    experienceId: number;
    positionName: string;
    startDate: string;
    endDate: string;
    isPresent: boolean;
    description: string;
    sortOrder: number;
}

interface ExperienceItem {
    id: number;
    organization: string;
    pictureUrl: string | null;
    isCurrent: boolean;
    startDate: string;
    endDate: string | null;
    sortOrder: number;
    positions: PositionItem[];
}

const inputClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20';

function PositionForm({
    experienceId,
    editing,
    onDone,
}: {
    experienceId: number;
    editing: PositionItem | null;
    onDone: () => void;
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        position_name: editing?.positionName ?? '',
        start_date: editing?.startDate ?? '',
        end_date: editing?.endDate ?? '',
        is_present: editing?.isPresent ?? false,
        description: editing?.description ?? '',
        sort_order: editing?.sortOrder ?? 1,
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        if (editing) {
            put(`/admin/experience-positions/${editing.id}`, {
                preserveScroll: true,
                onSuccess: onDone,
            });
        } else {
            post(`/admin/experiences/${experienceId}/positions`, {
                preserveScroll: true,
                onSuccess: onDone,
            });
        }
    }

    return (
        <form
            onSubmit={submit}
            className="mt-3 grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
        >
            <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Nama Posisi / Jabatan</label>
                <input
                    type="text"
                    value={data.position_name}
                    onChange={(e) => setData('position_name', e.target.value)}
                    placeholder="Fullstack Developer"
                    className={inputClass}
                />
                {errors.position_name && <p className="mt-1 text-xs text-red-600">{errors.position_name}</p>}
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

            <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Mulai *</label>
                <input
                    type="text"
                    value={data.start_date}
                    onChange={(e) => setData('start_date', e.target.value)}
                    placeholder="Maret 2026"
                    required
                    className={inputClass}
                />
                {errors.start_date && <p className="mt-1 text-xs text-red-600">{errors.start_date}</p>}
            </div>

            <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Selesai</label>
                <input
                    type="text"
                    value={data.end_date}
                    onChange={(e) => setData('end_date', e.target.value)}
                    placeholder="Sekarang"
                    className={inputClass}
                />
            </div>

            <div className="sm:col-span-2">
                <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                        type="checkbox"
                        checked={data.is_present}
                        onChange={(e) => setData('is_present', e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-sky-600"
                    />
                    Sedang berjalan (Present)
                </label>
            </div>

            <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-700">Deskripsi Pekerjaan</label>
                <textarea
                    rows={3}
                    value={data.description}
                    onChange={(e) => setData('description', e.target.value)}
                    className={inputClass}
                />
            </div>

            <div className="flex justify-end gap-2 sm:col-span-2">
                <button
                    type="button"
                    onClick={onDone}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-sky-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-sky-700 disabled:opacity-60"
                >
                    {editing ? 'Simpan Posisi' : 'Tambah Posisi'}
                </button>
            </div>
        </form>
    );
}

export default function Experiences({ experiences }: { experiences: ExperienceItem[] }) {
    const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
    const [addingPosFor, setAddingPosFor] = useState<number | null>(null);
    const [editingPos, setEditingPos] = useState<PositionItem | null>(null);
    const [fileKey, setFileKey] = useState(0);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        organization: '',
        start_date: '',
        end_date: '',
        is_current: false,
        organization_picture: null as File | null,
        remove_picture: false,
        sort_order: experiences.length + 1,
    });

    function resetExpForm() {
        setEditingExp(null);
        clearErrors();
        setFileKey((k) => k + 1);
        setData({
            organization: '',
            start_date: '',
            end_date: '',
            is_current: false,
            organization_picture: null,
            remove_picture: false,
            sort_order: experiences.length + 1,
        });
    }

    function startEditExp(exp: ExperienceItem) {
        setEditingExp(exp);
        clearErrors();
        setFileKey((k) => k + 1);
        setData({
            organization: exp.organization,
            start_date: exp.startDate,
            end_date: exp.endDate ?? '',
            is_current: exp.isCurrent,
            organization_picture: null,
            remove_picture: false,
            sort_order: exp.sortOrder,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function submitExp(event: FormEvent) {
        event.preventDefault();
        const options = {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setEditingExp(null);
                reset();
                setFileKey((k) => k + 1);
                setData('sort_order', experiences.length + 1);
            },
        };
        if (editingExp) {
            put(`/admin/experiences/${editingExp.id}`, options);
        } else {
            post('/admin/experiences', options);
        }
    }

    function deleteExp(exp: ExperienceItem) {
        if (!window.confirm(`Hapus pengalaman di "${exp.organization}" beserta semua posisinya?`)) {
            return;
        }
        router.delete(`/admin/experiences/${exp.id}`, { preserveScroll: true });
    }

    function deletePos(pos: PositionItem) {
        if (!window.confirm('Hapus posisi ini?')) {
            return;
        }
        router.delete(`/admin/experience-positions/${pos.id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Kelola Experience">
            <div className="flex flex-col gap-6">
                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-slate-900">
                            {editingExp ? `Edit Experience: ${editingExp.organization}` : 'Tambah Experience Baru'}
                        </h2>
                        {editingExp && (
                            <button
                                type="button"
                                onClick={resetExpForm}
                                className="text-xs font-medium text-slate-500 hover:text-slate-800"
                            >
                                Batal Edit
                            </button>
                        )}
                    </div>

                    <form onSubmit={submitExp} className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                                Organisasi / Perusahaan *
                            </label>
                            <input
                                type="text"
                                value={data.organization}
                                onChange={(e) => setData('organization', e.target.value)}
                                required
                                className={inputClass}
                            />
                            {errors.organization && <p className="mt-1 text-xs text-red-600">{errors.organization}</p>}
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

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Tanggal Mulai *</label>
                            <input
                                type="text"
                                value={data.start_date}
                                onChange={(e) => setData('start_date', e.target.value)}
                                placeholder="Maret 2026"
                                required
                                className={inputClass}
                            />
                            {errors.start_date && <p className="mt-1 text-xs text-red-600">{errors.start_date}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Tanggal Selesai</label>
                            <input
                                type="text"
                                value={data.end_date}
                                onChange={(e) => setData('end_date', e.target.value)}
                                placeholder="Sekarang"
                                className={inputClass}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="flex items-center gap-2 text-xs text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={data.is_current}
                                    onChange={(e) => setData('is_current', e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 text-sky-600"
                                />
                                Masih aktif bekerja di sini
                            </label>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                                Logo Organisasi (opsional)
                            </label>
                            {editingExp?.pictureUrl && !data.remove_picture && (
                                <div className="mb-2 flex items-center gap-3">
                                    <img
                                        src={editingExp.pictureUrl}
                                        alt=""
                                        className="h-10 w-10 rounded border border-slate-200 object-contain"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setData('remove_picture', true)}
                                        className="text-xs font-medium text-red-600 hover:underline"
                                    >
                                        Hapus logo
                                    </button>
                                </div>
                            )}
                            <input
                                key={fileKey}
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0] ?? null;
                                    setData('organization_picture', file);
                                    if (file) {
                                        setData('remove_picture', false);
                                    }
                                }}
                                className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
                            />
                            {errors.organization_picture && (
                                <p className="mt-1 text-xs text-red-600">{errors.organization_picture}</p>
                            )}
                        </div>

                        <div className="flex justify-end gap-2 sm:col-span-2">
                            {editingExp && (
                                <button
                                    type="button"
                                    onClick={resetExpForm}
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
                                {editingExp ? 'Simpan Perubahan' : 'Tambah Experience'}
                            </button>
                        </div>
                    </form>
                </section>

                <div className="flex flex-col gap-4">
                    {experiences.map((exp) => (
                        <section key={exp.id} className="rounded-lg border border-slate-200 bg-white p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    {exp.pictureUrl ? (
                                        <img
                                            src={exp.pictureUrl}
                                            alt=""
                                            className="h-11 w-11 rounded border border-slate-200 object-contain p-1"
                                        />
                                    ) : (
                                        <div className="flex h-11 w-11 items-center justify-center rounded border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
                                            {exp.organization.slice(0, 2).toUpperCase()}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-semibold text-slate-900">{exp.organization}</h3>
                                        <p className="text-xs text-slate-500">
                                            {exp.startDate} – {exp.endDate || 'Present'} • Urutan #{exp.sortOrder}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingPos(null);
                                            setAddingPosFor(addingPosFor === exp.id ? null : exp.id);
                                        }}
                                        className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
                                    >
                                        + Tambah Posisi
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => startEditExp(exp)}
                                        className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => deleteExp(exp)}
                                        className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>

                            {addingPosFor === exp.id && (
                                <PositionForm
                                    experienceId={exp.id}
                                    editing={null}
                                    onDone={() => setAddingPosFor(null)}
                                />
                            )}

                            <div className="mt-4 flex flex-col gap-3">
                                {exp.positions.length === 0 ? (
                                    <p className="text-xs text-slate-400">Belum ada posisi pada pengalaman ini.</p>
                                ) : (
                                    exp.positions.map((pos) => (
                                        <div key={pos.id} className="border-l-2 border-sky-500/40 pl-4">
                                            {editingPos?.id === pos.id ? (
                                                <PositionForm
                                                    experienceId={exp.id}
                                                    editing={pos}
                                                    onDone={() => setEditingPos(null)}
                                                />
                                            ) : (
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-800">
                                                            {pos.positionName || '(Tanpa judul posisi)'}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {pos.startDate} – {pos.endDate || 'Present'}
                                                        </p>
                                                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                                            {pos.description}
                                                        </p>
                                                    </div>
                                                    <div className="flex shrink-0 gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setAddingPosFor(null);
                                                                setEditingPos(pos);
                                                            }}
                                                            className="text-xs font-medium text-sky-600 hover:underline"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => deletePos(pos)}
                                                            className="text-xs font-medium text-red-600 hover:underline"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
