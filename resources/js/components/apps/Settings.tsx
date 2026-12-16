import { Icon } from '../Icon';
import { wallpapers } from '../../data/wallpapers';
import type { AppProps } from '../../types/os';

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
    return (
        <div className="flex items-center justify-between gap-4 py-2">
            <span className="text-sm text-gray-700">{label}</span>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label}
                onClick={onChange}
                className={['relative h-6 w-11 rounded-full transition', checked ? 'bg-[#0078d4]' : 'bg-gray-400'].join(
                    ' ',
                )}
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
        <div className="os-scroll h-full overflow-y-auto p-5 text-sm">
            <h2 className="text-xl font-semibold text-gray-900">Settings</h2>

            <section className="mt-5">
                <h3 className="mb-2 text-xs font-semibold tracking-wide text-gray-500 uppercase">Background</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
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
                                    'relative aspect-video overflow-hidden rounded-sm border-2 bg-cover bg-center transition',
                                    selected
                                        ? 'border-[#0078d4] shadow-md'
                                        : 'border-transparent hover:border-gray-300',
                                ].join(' ')}
                                style={{ backgroundImage: `url(${wallpaper.src})` }}
                            >
                                {selected && (
                                    <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0078d4] text-white">
                                        <Icon name="check" className="h-3 w-3" />
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className="mt-6 max-w-sm">
                <h3 className="mb-1 text-xs font-semibold tracking-wide text-gray-500 uppercase">System</h3>
                <Toggle label="Wifi" checked={state.tray.wifi} onChange={() => dispatch({ type: 'toggleWifi' })} />
                <Toggle
                    label="Mute volume"
                    checked={state.tray.mute}
                    onChange={() => dispatch({ type: 'toggleMute' })}
                />
            </section>
        </div>
    );
}
