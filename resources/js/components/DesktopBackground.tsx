import { GradFlow } from 'gradflow';
import { useEffect, useState } from 'react';

import { wallpapers } from '../data/wallpapers';

export default function DesktopBackground({ wallpaper }: { wallpaper: number }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const selected = wallpapers[wallpaper] ?? wallpapers[0];

    if (selected.kind === 'gradflow' && selected.gradflow) {
        return (
            <div className="absolute inset-0 overflow-hidden bg-[#060618]">
                {mounted ? (
                    <GradFlow
                        key={selected.id}
                        preset={selected.gradflow.preset}
                        config={selected.gradflow.config}
                        interactive
                        className="h-full w-full"
                    />
                ) : (
                    <div
                        className="h-full w-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${selected.src})` }}
                    />
                )}
            </div>
        );
    }

    return (
        <div
            className="absolute inset-0 bg-[#040818] bg-cover bg-center"
            style={{ backgroundImage: `url(${selected.src})` }}
        />
    );
}
