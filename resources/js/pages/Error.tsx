import { Link } from '@inertiajs/react';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <div className="flex min-h-screen flex-col justify-center bg-[#0078d4] px-[12vw] font-os text-white select-none">
            <div className="text-[clamp(4rem,12vw,9rem)] leading-none">:(</div>
            <p className="mt-6 max-w-2xl text-[clamp(1.1rem,2.4vw,1.8rem)] leading-snug">
                Your portfolio ran into a problem and needs to restart. We&apos;re just collecting some error
                information, and then we&apos;ll restart for you.
            </p>
            <p className="mt-8 text-[clamp(0.95rem,1.8vw,1.4rem)] text-white/90">
                Stop code: {error.status} {error.message}
            </p>
            <div className="mt-10">
                <Link
                    href="/"
                    className="inline-block rounded-sm bg-white px-5 py-2 text-base font-semibold text-[#0078d4] transition hover:bg-white/90"
                >
                    Back to desktop
                </Link>
            </div>
        </div>
    );
}
