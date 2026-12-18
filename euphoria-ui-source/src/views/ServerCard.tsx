
import { Cpu, HardDrive, MemoryStick, Server as ServerIcon, Wifi } from 'lucide-react';
import { bytesToString, NamedIcon } from '@pterodactyl/sdk';
import { type ViewProps, useThemeSettings } from '@pterodactyl/sdk/theme';
import type { ThemeSettings } from '../theme-types';

function Usage({ label, value, limit, icon: Icon }: {
    label: string;
    value: number;
    limit: number;
    icon: typeof Cpu;
}) {
    const percent = limit > 0
        ? Math.min(100, Math.max(0, (value / limit) * 100))
        : 0;

    return (
        <div className="euphoria-glass-inset min-w-0 rounded-xl p-3">
            <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                <Icon size={14} aria-hidden />
                <span className="truncate text-[0.68rem] font-medium uppercase tracking-wide">
                    {label}
                </span>
            </div>

            <p className="truncate text-sm font-semibold tabular-nums text-foreground">
                {label === 'CPU' ? `${value.toFixed(1)}%` : bytesToString(value)}
            </p>

            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary/70">
                <div
                    className="h-full rounded-full bg-primary transition-[width] duration-500"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}

export default function ServerCard({ model }: ViewProps<'dashboard.serverCard'>) {
    const { loadingGif } = useThemeSettings<ThemeSettings>();

    const state = model.state;
    const status = state.kind === 'ready'
        ? state.power
        : state.kind === 'loading'
            ? 'loading'
            : state.reason;

    const online = state.kind === 'ready' && state.power === 'running';

    return (
        <article className="
            euphoria-glass group relative isolate
            min-w-0 overflow-hidden rounded-3xl p-4
            transition duration-300 hover:-translate-y-1
            sm:p-5
        ">
            {/* Ambient corner lighting */}
            <div className="
                pointer-events-none absolute -right-16 -top-20
                size-52 rounded-full bg-primary/10 blur-[75px]
                transition-all duration-500
                group-hover:bg-primary/25
            " />

            <div className="relative z-10 flex min-w-0 items-start gap-3">
                {/* Server icon */}
                <div className="
                    grid size-11 shrink-0 place-items-center
                    rounded-2xl border border-primary/25
                    bg-primary/10 text-primary
                    shadow-[0_0_20px_rgba(217,70,166,0.10)]
                ">
                    <ServerIcon size={20} aria-hidden />
                </div>

                {/* Server information */}
                <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <h2 className="min-w-0 flex-1 truncate font-semibold text-foreground">
                            {model.name}
                        </h2>

                        <span className="
                            inline-flex items-center gap-1.5
                            rounded-full border border-white/10
                            bg-white/[0.035] px-2.5 py-1
                            text-[0.68rem] capitalize
                            text-muted-foreground backdrop-blur-md
                        ">
                            <span className={`
                                size-1.5 rounded-full
                                ${online
                                    ? 'bg-success shadow-[0_0_8px_rgba(53,214,154,0.7)]'
                                    : state.kind === 'loading'
                                        ? 'animate-pulse bg-warning'
                                        : 'bg-muted-foreground'
                                }
                            `} />
                            {status.replaceAll('-', ' ')}
                        </span>
                    </div>

                    <p className="mt-1 truncate text-sm text-muted-foreground">
                        {model.description || model.address || model.identifier}
                    </p>
                </div>

                <span className="
                    mt-1 shrink-0 text-muted-foreground
                    transition-all duration-300
                    group-hover:translate-x-1 group-hover:text-primary
                " aria-hidden>
                    <NamedIcon name="chevron-right" size={17} />
                </span>
            </div>

            {/* Resource usage */}
            <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {state.kind === 'ready' ? (
                    <>
                        <Usage
                            label="CPU"
                            value={state.cpu.value}
                            limit={state.cpu.limit}
                            icon={Cpu}
                        />

                        <Usage
                            label="Memory"
                            value={state.memory.value}
                            limit={state.memory.limit}
                            icon={MemoryStick}
                        />

                        <Usage
                            label="Storage"
                            value={state.disk.value}
                            limit={state.disk.limit}
                            icon={HardDrive}
                        />
                    </>
                ) : (
                    <div className="
                        euphoria-glass-inset col-span-full
                        flex items-center gap-2 rounded-xl p-3
                        text-xs text-muted-foreground
                    ">
                        {state.kind === 'loading' && loadingGif ? (
                            <img
                                src={loadingGif}
                                alt=""
                                className="size-6 shrink-0 rounded-md object-contain"
                            />
                        ) : (
                            <Wifi size={14} aria-hidden />
                        )}

                        {state.kind === 'loading'
                            ? 'Connecting to server…'
                            : `Usage is unavailable: ${state.reason.replaceAll('-', ' ')}`
                        }
                    </div>
                )}
            </div>
        </article>
    );
}
