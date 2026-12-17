import type { ComponentProps } from 'react';
import type { GradFlow } from 'gradflow';

import default_wallpaper from '../assets/wallpapers/default_wallpaper.jpg';
import gradflow_andromeda from '../assets/wallpapers/gradflow_andromeda.jpg';
import gradflow_halftone from '../assets/wallpapers/gradflow_halftone.jpg';
import wallpaper1 from '../assets/wallpapers/wallpaper1.jpg';
import wallpaper2 from '../assets/wallpapers/wallpaper2.jpg';
import wallpaper3 from '../assets/wallpapers/wallpaper3.jpg';
import win11_bloom from '../assets/wallpapers/win11_bloom.svg';

type GradFlowProps = ComponentProps<typeof GradFlow>;

export interface WallpaperOption {
    id: string;
    src: string;
    kind: 'gradflow' | 'image';
    gradflow?: Pick<GradFlowProps, 'config' | 'preset'>;
}

export const wallpapers: WallpaperOption[] = [
    {
        id: 'gradflow_halftone',
        src: gradflow_halftone,
        kind: 'gradflow',
        gradflow: {
            config: {
                type: 'halftone',
                color1: '#101840',
                color2: '#f3ecde',
                color3: '#f0501e',
                speed: 0.6,
                scale: 1,
                noise: 0,
            },
        },
    },
    {
        id: 'gradflow_andromeda',
        src: gradflow_andromeda,
        kind: 'gradflow',
        gradflow: {
            preset: 'andromeda',
        },
    },
    { id: 'win11_bloom', src: win11_bloom, kind: 'image' },
    { id: 'default_wall', src: default_wallpaper, kind: 'image' },
    { id: 'wall_1', src: wallpaper1, kind: 'image' },
    { id: 'wall_2', src: wallpaper2, kind: 'image' },
    { id: 'wall_3', src: wallpaper3, kind: 'image' },
];
