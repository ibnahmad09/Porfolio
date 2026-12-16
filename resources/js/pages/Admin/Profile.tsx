import { useForm } from '@inertiajs/react';
import { useEffect, useState, type FormEvent } from 'react';

import AdminLayout from '../../layouts/AdminLayout';

interface ProfileData {
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
    resumeUrl: string | null;
    email: string;
    linkedin: string;
    github: string;
    instagram: string;
    intro: string;
    description: string;
    outro: string;
}

const inputClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20';

export default function Profile({ profile }: { profile: ProfileData }) {
    const { data, setData, post, processing, errors } = useForm({
        first_name: profile.firstName,
        last_name: profile.lastName,
        email: profile.email,
        linkedin: profile.linkedin,
        github: profile.github,
        instagram: profile.instagram,
        intro: profile.intro,
        description: profile.description,
        outro: profile.outro,
        avatar: null as File | null,
        remove_avatar: false,
        resume: null as File | null,
        remove_resume: false,
    });

    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!data.avatar) {
            setAvatarPreview(null);
            return;
        }
        const url = URL.createObjectURL(data.avatar);
        setAvatarPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [data.avatar]);

    function submit(event: FormEvent) {
        event.preventDefault();
        post('/admin/profile', {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    const activeAvatar = avatarPreview ?? (!data.remove_avatar ? profile.avatarUrl : null);

    return (
        <AdminLayout title="Profil & About Me">
            <form onSubmit={submit} className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Nama Depan</label>
                        <input
                            type="text"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.first_name && <p className="mt-1 text-xs text-red-600">{errors.first_name}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Nama Belakang</label>
                        <input
                            type="text"
                            value={data.last_name}
                            onChange={(e) => setData('last_name', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.last_name && <p className="mt-1 text-xs text-red-600">{errors.last_name}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Username GitHub</label>
                        <input
                            type="text"
                            value={data.github}
                            onChange={(e) => setData('github', e.target.value)}
                            placeholder="ibnahmad09"
                            className={inputClass}
                        />
                        {errors.github && <p className="mt-1 text-xs text-red-600">{errors.github}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Path LinkedIn</label>
                        <input
                            type="text"
                            value={data.linkedin}
                            onChange={(e) => setData('linkedin', e.target.value)}
                            placeholder="in/nama-profil-anda"
                            className={inputClass}
                        />
                        {errors.linkedin && <p className="mt-1 text-xs text-red-600">{errors.linkedin}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Username Instagram</label>
                        <input
                            type="text"
                            value={data.instagram}
                            onChange={(e) => setData('instagram', e.target.value)}
                            placeholder="adityahmad._"
                            className={inputClass}
                        />
                        {errors.instagram && <p className="mt-1 text-xs text-red-600">{errors.instagram}</p>}
                    </div>
                </div>

                <div className="grid gap-4 border-t border-slate-100 pt-5">
                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Intro (Headline)</label>
                        <input
                            type="text"
                            value={data.intro}
                            onChange={(e) => setData('intro', e.target.value)}
                            className={inputClass}
                        />
                        {errors.intro && <p className="mt-1 text-xs text-red-600">{errors.intro}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Deskripsi About Me</label>
                        <textarea
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className={inputClass}
                        />
                        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Outro</label>
                        <textarea
                            rows={3}
                            value={data.outro}
                            onChange={(e) => setData('outro', e.target.value)}
                            className={inputClass}
                        />
                        {errors.outro && <p className="mt-1 text-xs text-red-600">{errors.outro}</p>}
                    </div>
                </div>

                <div className="grid gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-xs font-medium text-slate-700">Foto Profil</label>
                        {activeAvatar && (
                            <div className="mb-3 flex items-center gap-3">
                                <img
                                    src={activeAvatar}
                                    alt="Preview avatar"
                                    className="h-16 w-16 rounded-full border border-slate-200 object-cover object-top"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setData('avatar', null);
                                        setData('remove_avatar', true);
                                    }}
                                    className="text-xs font-medium text-red-600 hover:underline"
                                >
                                    Hapus foto
                                </button>
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0] ?? null;
                                setData('avatar', file);
                                if (file) {
                                    setData('remove_avatar', false);
                                }
                            }}
                            className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
                        />
                        {errors.avatar && <p className="mt-1 text-xs text-red-600">{errors.avatar}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-medium text-slate-700">File Resume (PDF)</label>
                        {profile.resumeUrl && !data.remove_resume && (
                            <div className="mb-3 flex items-center gap-3 text-xs">
                                <a
                                    href={profile.resumeUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-medium text-sky-600 hover:underline"
                                >
                                    Lihat Resume Saat Ini ↗
                                </a>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setData('resume', null);
                                        setData('remove_resume', true);
                                    }}
                                    className="font-medium text-red-600 hover:underline"
                                >
                                    Hapus PDF
                                </button>
                            </div>
                        )}
                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => {
                                const file = e.target.files?.[0] ?? null;
                                setData('resume', file);
                                if (file) {
                                    setData('remove_resume', false);
                                }
                            }}
                            className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
                        />
                        {errors.resume && <p className="mt-1 text-xs text-red-600">{errors.resume}</p>}
                    </div>
                </div>

                <div className="flex justify-end border-t border-slate-100 pt-4">
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-sky-700 disabled:opacity-60"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan Profil'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
