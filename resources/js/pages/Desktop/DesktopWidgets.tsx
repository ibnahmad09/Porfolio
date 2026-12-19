import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
} from 'react';

import { Icon } from '../../components/Icon';

interface WeatherState {
    location: string;
    temperature: number;
    windSpeed: number;
    humidity: number;
    code: number;
    loading: boolean;
}

type WidgetId = 'clock' | 'weather' | 'calendar';

interface WidgetPos {
    x: number;
    y: number;
    z: number;
}

interface DragState {
    id: WidgetId;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    areaWidth: number;
    areaHeight: number;
    widgetWidth: number;
    widgetHeight: number;
}

const DEFAULT_COORDS = { lat: 0.5071, lon: 101.4478, label: 'Pekanbaru, ID' };
const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WIDGET_WIDTH = 304;

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), Math.max(min, max));
}

function weatherMeta(code: number): { label: string; emoji: string } {
    if (code === 0) return { label: 'Cerah', emoji: '☀️' };
    if (code <= 3) return { label: 'Cerah Berawan', emoji: '⛅' };
    if (code <= 48) return { label: 'Berkabut', emoji: '🌫️' };
    if (code <= 67) return { label: 'Hujan Ringan', emoji: '🌧️' };
    if (code <= 82) return { label: 'Hujan Deras', emoji: '⛈️' };
    return { label: 'Badai Petir', emoji: '🌩️' };
}

function greetingFor(hour: number): string {
    if (hour < 11) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
}

function ClockWidget() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const timer = window.setInterval(() => setNow(new Date()), 1000);
        return () => window.clearInterval(timer);
    }, []);

    const timeText = now
        ? now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false })
        : '--:--';
    const secondsText = now ? String(now.getSeconds()).padStart(2, '0') : '00';
    const dateText = now
        ? now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
        : '';
    const greeting = now ? greetingFor(now.getHours()) : '';

    return (
        <>
            <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-wide text-blue-200/80 uppercase">
                    {greeting || 'Waktu Lokal'}
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/60" />
            </div>

            <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight tabular-nums">{timeText}</span>
                <span className="text-sm font-medium text-blue-300/80 tabular-nums">:{secondsText}</span>
            </div>

            <p className="mt-1 text-xs text-slate-300/90">{dateText}</p>
        </>
    );
}

function WeatherWidget() {
    const [weather, setWeather] = useState<WeatherState>({
        location: DEFAULT_COORDS.label,
        temperature: 29,
        windSpeed: 10,
        humidity: 74,
        code: 2,
        loading: true,
    });

    const loadWeather = useCallback(async (lat: number, lon: number, location: string) => {
        setWeather((prev) => ({ ...prev, loading: true, location }));
        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Weather fetch failed');
            }
            const json = (await response.json()) as {
                current?: {
                    temperature_2m?: number;
                    relative_humidity_2m?: number;
                    weather_code?: number;
                    wind_speed_10m?: number;
                };
            };
            const current = json.current;
            if (current) {
                setWeather({
                    location,
                    temperature: Math.round(current.temperature_2m ?? 29),
                    humidity: Math.round(current.relative_humidity_2m ?? 74),
                    windSpeed: Math.round(current.wind_speed_10m ?? 10),
                    code: current.weather_code ?? 2,
                    loading: false,
                });
                return;
            }
        } catch {
            // Keep graceful fallback values when offline.
        }
        setWeather((prev) => ({ ...prev, loading: false }));
    }, []);

    useEffect(() => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    void loadWeather(pos.coords.latitude, pos.coords.longitude, 'Lokasi Anda');
                },
                () => {
                    void loadWeather(DEFAULT_COORDS.lat, DEFAULT_COORDS.lon, DEFAULT_COORDS.label);
                },
                { timeout: 4000 },
            );
        } else {
            void loadWeather(DEFAULT_COORDS.lat, DEFAULT_COORDS.lon, DEFAULT_COORDS.label);
        }
    }, [loadWeather]);

    const meta = weatherMeta(weather.code);

    return (
        <>
            <div className="flex items-center justify-between gap-2">
                <div>
                    <p className="text-[11px] font-medium tracking-wide text-blue-200/80 uppercase">Cuaca</p>
                    <p className="text-xs text-slate-300">{weather.location}</p>
                </div>
                <button
                    type="button"
                    aria-label="Refresh weather"
                    title="Muat ulang cuaca"
                    onClick={() => void loadWeather(DEFAULT_COORDS.lat, DEFAULT_COORDS.lon, weather.location)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                    <Icon name="refresh" className={`h-3.5 w-3.5 ${weather.loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-3xl leading-none" aria-hidden="true">
                        {meta.emoji}
                    </span>
                    <div>
                        <p className="text-3xl font-semibold tracking-tight tabular-nums">{weather.temperature}°C</p>
                        <p className="text-xs text-slate-300">{meta.label}</p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-1 text-[11px] text-slate-300">
                    <span>Kelembapan {weather.humidity}%</span>
                    <span>Angin {weather.windSpeed} km/j</span>
                </div>
            </div>
        </>
    );
}

function CalendarWidget() {
    const [today, setToday] = useState<Date | null>(null);
    const [cursor, setCursor] = useState<{ year: number; month: number } | null>(null);

    useEffect(() => {
        const current = new Date();
        setToday(current);
        setCursor({ year: current.getFullYear(), month: current.getMonth() });
    }, []);

    const cells = useMemo(() => {
        if (!cursor) {
            return [];
        }
        const firstDay = new Date(cursor.year, cursor.month, 1).getDay();
        const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
        const result: (number | null)[] = Array.from({ length: firstDay }, () => null);
        for (let day = 1; day <= daysInMonth; day += 1) {
            result.push(day);
        }
        return result;
    }, [cursor]);

    const monthLabel = cursor
        ? new Date(cursor.year, cursor.month, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
        : '';

    function shiftMonth(delta: number) {
        setCursor((prev) => {
            if (!prev) return prev;
            const next = new Date(prev.year, prev.month + delta, 1);
            return { year: next.getFullYear(), month: next.getMonth() };
        });
    }

    return (
        <>
            <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold capitalize text-white">{monthLabel}</p>
                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        aria-label="Bulan sebelumnya"
                        onClick={() => shiftMonth(-1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md text-white/70 transition hover:bg-white/10 hover:text-white"
                    >
                        <Icon name="chevronLeft" className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        aria-label="Bulan berikutnya"
                        onClick={() => shiftMonth(1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md text-white/70 transition hover:bg-white/10 hover:text-white"
                    >
                        <Icon name="chevronRight" className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-slate-400">
                {DAYS.map((day) => (
                    <span key={day} className="py-1">
                        {day}
                    </span>
                ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
                {cells.map((day, index) => {
                    if (day === null) {
                        return <span key={`empty-${index}`} />;
                    }
                    const isToday =
                        today !== null &&
                        cursor !== null &&
                        day === today.getDate() &&
                        cursor.month === today.getMonth() &&
                        cursor.year === today.getFullYear();
                    return (
                        <span
                            key={day}
                            className={[
                                'flex h-7 items-center justify-center rounded-lg tabular-nums transition',
                                isToday
                                    ? 'bg-[#3b6bff] font-semibold text-white shadow-md shadow-blue-600/40'
                                    : 'text-slate-200 hover:bg-white/10',
                            ].join(' ')}
                        >
                            {day}
                        </span>
                    );
                })}
            </div>
        </>
    );
}

function DraggableCard({
    id,
    pos,
    dragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    children,
}: {
    id: WidgetId;
    pos: WidgetPos;
    dragging: boolean;
    onPointerDown: (id: WidgetId, event: ReactPointerEvent<HTMLElement>) => void;
    onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerUp: () => void;
    children: ReactNode;
}) {
    return (
        <section
            onPointerDown={(event) => onPointerDown(id, event)}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClick={(event) => event.stopPropagation()}
            style={{ left: pos.x, top: pos.y, zIndex: pos.z }}
            className={[
                'os-blur pointer-events-auto absolute w-72 rounded-2xl p-4 text-white transition-shadow select-none touch-none sm:w-[304px]',
                dragging
                    ? 'cursor-grabbing ring-1 ring-blue-400/60 shadow-2xl shadow-blue-950/70'
                    : 'cursor-grab hover:border-white/20',
            ].join(' ')}
        >
            {children}
        </section>
    );
}

export default function DesktopWidgets() {
    const layerRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<DragState | null>(null);
    const [draggingId, setDraggingId] = useState<WidgetId | null>(null);
    const [positions, setPositions] = useState<Record<WidgetId, WidgetPos> | null>(null);

    useEffect(() => {
        function computeInitial() {
            const rect = layerRef.current?.getBoundingClientRect();
            if (!rect) return;
            const width = Math.min(WIDGET_WIDTH, rect.width - 24);
            const rightX = Math.max(16, Math.round(rect.width - width - 16));
            setPositions((prev) => {
                if (!prev) {
                    return {
                        clock: { x: rightX, y: 16, z: 1 },
                        weather: { x: rightX, y: 152, z: 2 },
                        calendar: { x: rightX, y: 294, z: 3 },
                    };
                }
                return {
                    clock: {
                        ...prev.clock,
                        x: clamp(prev.clock.x, 8, rect.width - width - 8),
                        y: clamp(prev.clock.y, 8, rect.height - 120),
                    },
                    weather: {
                        ...prev.weather,
                        x: clamp(prev.weather.x, 8, rect.width - width - 8),
                        y: clamp(prev.weather.y, 8, rect.height - 120),
                    },
                    calendar: {
                        ...prev.calendar,
                        x: clamp(prev.calendar.x, 8, rect.width - width - 8),
                        y: clamp(prev.calendar.y, 8, rect.height - 120),
                    },
                };
            });
        }

        computeInitial();
        window.addEventListener('resize', computeInitial);
        return () => window.removeEventListener('resize', computeInitial);
    }, []);

    function handlePointerDown(id: WidgetId, event: ReactPointerEvent<HTMLElement>) {
        if (event.button !== 0 || !positions) {
            return;
        }
        const target = event.target as HTMLElement | null;
        if (target?.closest('button, a, input')) {
            return;
        }
        const area = layerRef.current?.getBoundingClientRect();
        const card = event.currentTarget.getBoundingClientRect();
        if (!area) {
            return;
        }

        const nextZ = Math.max(positions.clock.z, positions.weather.z, positions.calendar.z) + 1;
        setPositions((prev) => (prev ? { ...prev, [id]: { ...prev[id], z: nextZ } } : prev));
        setDraggingId(id);

        dragRef.current = {
            id,
            startX: event.clientX,
            startY: event.clientY,
            originX: positions[id].x,
            originY: positions[id].y,
            areaWidth: area.width,
            areaHeight: area.height,
            widgetWidth: card.width,
            widgetHeight: card.height,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
        const current = dragRef.current;
        if (!current) {
            return;
        }
        const nextX = clamp(
            current.originX + event.clientX - current.startX,
            8,
            current.areaWidth - current.widgetWidth - 8,
        );
        const nextY = clamp(
            current.originY + event.clientY - current.startY,
            8,
            current.areaHeight - current.widgetHeight - 8,
        );
        setPositions((prev) => (prev ? { ...prev, [current.id]: { ...prev[current.id], x: nextX, y: nextY } } : prev));
    }

    function handlePointerUp() {
        dragRef.current = null;
        setDraggingId(null);
    }

    return (
        <div ref={layerRef} aria-label="Desktop Widgets" className="pointer-events-none absolute inset-0 z-0 isolate">
            {positions && (
                <>
                    <DraggableCard
                        id="clock"
                        pos={positions.clock}
                        dragging={draggingId === 'clock'}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                    >
                        <ClockWidget />
                    </DraggableCard>

                    <DraggableCard
                        id="weather"
                        pos={positions.weather}
                        dragging={draggingId === 'weather'}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                    >
                        <WeatherWidget />
                    </DraggableCard>

                    <DraggableCard
                        id="calendar"
                        pos={positions.calendar}
                        dragging={draggingId === 'calendar'}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                    >
                        <CalendarWidget />
                    </DraggableCard>
                </>
            )}
        </div>
    );
}
