import { router, useForm } from '@inertiajs/react';
import { useEffect, useState, type FormEvent } from 'react';

import AdminLayout from '../../layouts/AdminLayout';

interface ProjectItem {
    id: number;
    projectName: string;
    description: string;
    madeWith: string[];
    link: string;
    imageUrl: string | null;
    hasUploadedImage: boolean;
    resolvedImage: string | null;
    sortOrder: number;
}

const inputClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20';

export default function Projects({ projects }: { projects: ProjectItem[] }) {
    const [editing, setEditing] = useState<ProjectItem | null>(null);
    const [fileInputKey, setFileInputKey] = useState(0);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        project_name: '',
        description: '',
        made_with: '',
        link: '',
        image: null as File | null,
        image_url: '',
        remove_image: false,
        sort_order: projects.length + 1,
    });

    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!data.image) {
            setPreviewUrl(null);
            return;
        }
        const url = URL.createObjectURL(data.image);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [data.image]);

    function startCreate() {
        setEditing(null);
        clearErrors();
        setFileInputKey((k) => k + 1);
        setData({
            project_name: '',
            description: '',
            made_with: '',
            link: '',
            image: null,
            image_url: '',
            remove_image: false,
            sort_order: projects.length + 1,
        });
    }

    function startEdit(project: ProjectItem) {
        setEditing(project);
        clearErrors();
        setFileInputKey((k) => k + 1);
        setData({
            project_name: project.projectName,
            description: project.description,
            made_with: project.madeWith.join(', '),
            link: project.link,
            image: null,
            image_url: project.imageUrl ?? '',
            remove_image: false,
            sort_order: project.sortOrder,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        const options = {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setEditing(null);
                reset();
                setFileInputKey((k) => k + 1);
                setData('sort_order', projects.length + 1);
            },
        };

        if (editing) {
            put(`/admin/projects/${editing.id}`, options);
        } else {
            post('/admin/projects', options);
        }
    }

    function handleDelete(project: ProjectItem) {
        if (!window.confirm(`Hapus project "${project.projectName}"?`)) {
            return;
        }
        router.delete(`/admin/projects/${project.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (editing?.id === project.id) {
                    startCreate();
                }
            },
        });
    }

    const activePreview =
        previewUrl ??
        (!data.remove_image
            ? data.image_url.trim() || editing?.resolvedImage || null
            : null);

    return (
        <AdminLayout title="Kelola Projects">
            <div className="flex flex-col gap-6">
                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-slate-900">
                            {editing ? `Edit Project: ${editing.projectName}` : 'Tambah Project Baru'}
                        </h2>
                        {editing && (
                            <button
                                type="button"
                                onClick={startCreate}
                                className="text-xs font-medium text-slate-500 hover:text-slate-800"
                            >
                                Batal Edit
                            </button>
                        )}
                    </div>

                    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Nama Project *</label>
                            <input
                                type="text"
                                value={data.project_name}
                                onChange={(e) => setData('project_name', e.target.value)}
                                required
                                className={inputClass}
                            />
                            {errors.project_name && <p className="mt-1 text-xs text-red-600">{errors.project_name}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Link Project</label>
                            <input
                                type="url"
                                value={data.link}
                                onChange={(e) => setData('link', e.target.value)}
                                placeholder="https://example.com"
                                className={inputClass}
                            />
                            {errors.link && <p className="mt-1 text-xs text-red-600">{errors.link}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                                Teknologi (pisahkan dengan koma)
                            </label>
                            <input
                                type="text"
                                value={data.made_with}
                                onChange={(e) => setData('made_with', e.target.value)}
                                placeholder="Wordpress, Canva, React"
                                className={inputClass}
                            />
                            {errors.made_with && <p className="mt-1 text-xs text-red-600">{errors.made_with}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">Urutan Tampil</label>
                            <input
                                type="number"
                                value={data.sort_order}
                                onChange={(e) => setData('sort_order', Number(e.target.value) || 0)}
                                className={inputClass}
                            />
                            {errors.sort_order && <p className="mt-1 text-xs text-red-600">{errors.sort_order}</p>}
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-1 block text-xs font-medium text-slate-700">Deskripsi</label>
                            <textarea
                                rows={3}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className={inputClass}
                            />
                            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
                        </div>

                        <div className="rounded-md border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
                            <p className="mb-3 text-xs font-semibold text-slate-700">
                                Gambar Project (Upload File atau URL Eksternal)
                            </p>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">
                                        Upload Gambar (PNG, JPG, WebP — maks 5MB)
                                    </label>
                                    <input
                                        key={fileInputKey}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0] ?? null;
                                            setData('image', file);
                                            if (file) {
                                                setData('remove_image', false);
                                            }
                                        }}
                                        className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-medium file:text-slate-700 file:ring-1 file:ring-slate-300 hover:file:bg-slate-100"
                                    />
                                    {errors.image && <p className="mt-1 text-xs text-red-600">{errors.image}</p>}
                                </div>

                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">
                                        Atau URL Gambar Eksternal (opsional)
                                    </label>
                                    <input
                                        type="url"
                                        value={data.image_url}
                                        onChange={(e) => {
                                            setData('image_url', e.target.value);
                                            if (e.target.value.trim().length > 0) {
                                                setData('remove_image', false);
                                            }
                                        }}
                                        placeholder="https://example.com/screenshot.png"
                                        className={inputClass}
                                    />
                                    {errors.image_url && (
                                        <p className="mt-1 text-xs text-red-600">{errors.image_url}</p>
                                    )}
                                </div>
                            </div>

                            {activePreview && (
                                <div className="mt-4 flex flex-wrap items-start gap-4">
                                    <img
                                        src={activePreview}
                                        alt="Preview gambar project"
                                        className="h-28 w-48 rounded-md border border-slate-200 bg-white object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData('image', null);
                                            setData('image_url', '');
                                            setData('remove_image', true);
                                            setFileInputKey((k) => k + 1);
                                        }}
                                        className="rounded-md border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                        Hapus Gambar
                                    </button>
                                </div>
                            )}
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
                                className="rounded-md bg-sky-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-sky-700 disabled:opacity-60"
                            >
                                {processing
                                    ? 'Menyimpan...'
                                    : editing
                                      ? 'Simpan Perubahan'
                                      : 'Tambah Project'}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-slate-900">
                            Daftar Projects ({projects.length})
                        </h2>
                    </div>

                    {projects.length === 0 ? (
                        <p className="text-sm text-slate-500">Belum ada project.</p>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {projects.map((project) => (
                                <div
                                    key={project.id}
                                    className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
                                >
                                    {project.resolvedImage ? (
                                        <img
                                            src={project.resolvedImage}
                                            alt={project.projectName}
                                            className="aspect-video w-full border-b border-slate-200 object-cover"
                                        />
                                    ) : (
                                        <div className="flex aspect-video w-full items-center justify-center border-b border-slate-200 bg-slate-100 text-xs text-slate-400">
                                            Belum ada gambar
                                        </div>
                                    )}

                                    <div className="flex flex-1 flex-col p-4">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="font-semibold text-slate-900">{project.projectName}</h3>
                                            <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500">
                                                #{project.sortOrder}
                                            </span>
                                        </div>
                                        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                                            {project.description}
                                        </p>

                                        {project.madeWith.length > 0 && (
                                            <div className="mt-3 flex flex-wrap gap-1">
                                                {project.madeWith.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-2 truncate text-xs text-sky-600 hover:underline"
                                            >
                                                {project.link}
                                            </a>
                                        )}

                                        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                                            <button
                                                type="button"
                                                onClick={() => startEdit(project)}
                                                className="flex-1 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(project)}
                                                className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}
