import { wallpapers } from '../../data/wallpapers';
import type { AppProps } from '../../types/os';
import { Icon } from '../Icon';

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
    return (
        <div className="os-glass-card flex items-center justify-between gap-4 rounded-xl px-4 py-3">
            <span className="text-sm text-slate-200">{label}</span>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label}
                onClick={onChange}
                className={[
                    'relative h-6 w-11 rounded-full transition',
                    checked ? 'bg-[#3b6bff]' : 'bg-white/20',
                ].join(' ')}
            >
                <span
                    className={[
                        'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all',
                        checked ? 'left-[22px]' : 'left-0.5',
                    ].join(' ')}
                />
            </button>
        </div>
    );
}

export default function Settings({ state, dispatch }: AppProps) {
    return (
        <div className="os-scroll h-full overflow-y-auto p-5 text-sm text-slate-100">
            <h2 className="text-xl font-semibold text-white">Personalization & Settings</h2>
            <p className="mt-1 text-xs text-slate-400">Choose your Windows 11 desktop wallpaper and quick toggles.</p>

            <section className="mt-5">
                <h3 className="mb-3 text-xs font-semibold tracking-wide text-slate-400 uppercase">Background</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {wallpapers.map((wallpaper, index) => {
                        const selected = state.wallpaper === index;
                        return (
                            <button
                                key={wallpaper.id}
                                type="button"
                                aria-label={`Wallpaper ${index + 1}`}
                                aria-pressed={selected}
                                onClick={() => dispatch({ type: 'setWallpaper', index })}
                                className={[
                                    'relative aspect-video overflow-hidden rounded-xl border-2 bg-[#040818] bg-cover bg-center transition',
                                    selected
                                        ? 'border-[#4f7cff] shadow-lg shadow-blue-600/30'
                                        : 'border-white/10 hover:border-white/35',
                                ].join(' ')}
                                style={{ backgroundImage: `url(${wallpaper.src})` }}
                            >
                                {selected && (
                                    <span className="absolute right-2 bottom-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#3b6bff] text-white shadow">
                                        <Icon name="check" className="h-3 w-3" />
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className="mt-6 max-w-sm">
                <h3 className="mb-3 text-xs font-semibold tracking-wide text-slate-400 uppercase">System</h3>
                <div className="flex flex-col gap-2.5">
                    <Toggle
                        label="Wifi"
                        checked={state.tray.wifi}
                        onChange={() => dispatch({ type: 'toggleWifi' })}
                    />
                    <Toggle
                        label="Mute volume"
                        checked={state.tray.mute}
                        onChange={() => dispatch({ type: 'toggleMute' })}
                    />
                </div>
            </section>
        </div>
    );
}
