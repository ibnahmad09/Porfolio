import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';

import { Icon } from '../../components/Icon';
import type { AppDefinition, WindowState } from '../../types/os';

const MOBILE_QUERY = '(max-width: 767px)';

export function useIsMobile() {
    const [mobile, setMobile] = useState(false);

    useEffect(() => {
        const query = window.matchMedia(MOBILE_QUERY);
        const update = () => setMobile(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    return mobile;
}

interface DragState {
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    areaWidth: number;
    areaHeight: number;
}

interface Props {
    app: AppDefinition;
    state: WindowState;
    onFocus: () => void;
    onMove: (x: number, y: number) => void;
    onMinimize: () => void;
    onToggleMaximize: () => void;
    onClose: () => void;
    children: ReactNode;
}

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), Math.max(min, max));
}

export default function Window({
    app,
    state,
    onFocus,
    onMove,
    onMinimize,
    onToggleMaximize,
    onClose,
    children,
}: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const drag = useRef<DragState | null>(null);
    const mobile = useIsMobile();
    const fullscreen = state.maximized || mobile;

    useEffect(() => {
        function keepInView() {
            const area = ref.current?.parentElement;
            if (!area || state.maximized) {
                return;
            }
            const rect = area.getBoundingClientRect();
            const x = clamp(state.x, 120 - app.width, rect.width - 120);
            const y = clamp(state.y, 0, rect.height - 48);
            if (x !== state.x || y !== state.y) {
                onMove(x, y);
            }
        }

        keepInView();
        window.addEventListener('resize', keepInView);
        return () => window.removeEventListener('resize', keepInView);
    }, [app.width, state.x, state.y, state.maximized, onMove]);

    function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
        if (fullscreen || event.button !== 0) {
            return;
        }
        const area = ref.current?.parentElement?.getBoundingClientRect();
        if (!area) {
            return;
        }
        drag.current = {
            startX: event.clientX,
            startY: event.clientY,
            originX: state.x,
            originY: state.y,
            areaWidth: area.width,
            areaHeight: area.height,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function moveWindow(event: ReactPointerEvent<HTMLDivElement>) {
        const current = drag.current;
        if (!current) {
            return;
        }
        const x = current.originX + event.clientX - current.startX;
        const y = current.originY + event.clientY - current.startY;
        onMove(clamp(x, 120 - app.width, current.areaWidth - 120), clamp(y, 0, current.areaHeight - 48));
    }

    function endDrag() {
        drag.current = null;
    }

    const positionStyle = fullscreen
        ? undefined
        : { left: state.x, top: state.y, width: app.width, height: app.height };

    return (
        <div
            ref={ref}
            onPointerDown={onFocus}
            style={{ ...positionStyle, zIndex: state.z }}
            className={[
                'os-window absolute flex flex-col overflow-hidden text-slate-100',
                fullscreen ? 'inset-0 rounded-none border-0' : 'max-h-full max-w-full rounded-2xl',
            ].join(' ')}
        >
            <div
                onPointerDown={startDrag}
                onPointerMove={moveWindow}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onDoubleClick={() => !mobile && onToggleMaximize()}
                className={[
                    'flex h-11 shrink-0 items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 text-slate-100 select-none',
                    fullscreen ? '' : 'cursor-grab active:cursor-grabbing',
                ].join(' ')}
            >
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.08] px-3 py-1">
                        <img src={app.icon} alt="" className="h-4 w-4 shrink-0 object-contain" />
                        <span className="truncate text-xs font-medium text-white">{app.name}</span>
                    </div>
                </div>

                <div
                    className="flex items-center gap-1 cursor-default"
                    onPointerDown={(event) => event.stopPropagation()}
                    onDoubleClick={(event) => event.stopPropagation()}
                >
                    <button
                        type="button"
                        aria-label="Minimize"
                        title="Minimize"
                        onClick={onMinimize}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10 hover:text-white"
                    >
                        <Icon name="minimize" className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        aria-label={state.maximized ? 'Restore' : 'Maximize'}
                        title={state.maximized ? 'Restore' : 'Maximize'}
                        onClick={onToggleMaximize}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10 hover:text-white"
                    >
                        <Icon name={state.maximized ? 'restore' : 'maximize'} className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        aria-label="Close"
                        title="Close"
                        onClick={onClose}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-[#e81123] hover:text-white"
                    >
                        <Icon name="close" className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            <div className="os-scroll min-h-0 flex-1 overflow-auto bg-transparent">{children}</div>
        </div>
    );
}
