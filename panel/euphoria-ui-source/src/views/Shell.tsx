import { useEffect, useState } from 'react';
import { LogOut, Megaphone, Menu, X } from 'lucide-react';
import { Avatar, NamedIcon, PanelLink, SpinnerOverlay, cn, usePanelLocation } from '@pterodactyl/sdk';
import { Main, Navigation, NavigationLink, Slot, View, useThemeSettings, type AppArea, type ViewProps } from '@pterodactyl/sdk/theme';
import type { ThemeSettings } from '../theme-types';

const linkClass = 'flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground no-underline transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:bg-primary/15 data-[status=active]:text-sidebar-accent-foreground';

function AreaSlot({ area, position }: { area: Exclude<AppArea, { kind: 'dashboard' }>; position: 'before' | 'after' }) {
    if (area.kind === 'server') return <Slot name={`server.navigation.${position}`} data={area.server} />;
    if (area.kind === 'account') return <Slot name={`account.navigation.${position}`} />;
    return <Slot name={`panel.navigation.${position}`} />;
}

function AreaNavigation({ area }: { area: AppArea }) {
    if (area.kind === 'dashboard') return null;
    const items = area.kind === 'server' && area.adminLink ? [...area.nav.items, area.adminLink] : area.nav.items;
    const title = area.kind === 'server' ? area.name : area.kind === 'account' ? 'Account' : 'Administration';
    return (
        <section className='mt-7'>
            <p className='mb-3 px-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground'>{title}</p>
            <AreaSlot area={area} position='before' />
            <Navigation items={items}>
                {(item, { badge }) => <NavigationLink item={item} className={cn(linkClass, 'group')}>{item.icon && <NamedIcon name={item.icon} size={17} aria-hidden />}<span className='min-w-0 flex-1 truncate'>{item.label}</span>{badge}</NavigationLink>}
            </Navigation>
            <AreaSlot area={area} position='after' />
        </section>
    );
}

export default function Shell({ model, children }: ViewProps<'layout.app'>) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [announcementDismissed, setAnnouncementDismissed] = useState(false);
    const { pathname } = usePanelLocation();
    const settings = useThemeSettings<ThemeSettings>();
    const { brand, user } = model;
    let videoUrl = '';
    try {
        const parsed = new URL(settings.backgroundVideo);
        if (parsed.protocol === 'https:') videoUrl = parsed.href;
    } catch { /* No video URL configured. */ }

    useEffect(() => setDrawerOpen(false), [pathname]);
    useEffect(() => {
        try {
            setAnnouncementDismissed(Boolean(settings.announcement && sessionStorage.getItem('euphoria-dismissed-announcement') === settings.announcement));
        } catch { setAnnouncementDismissed(false); }
    }, [settings.announcement]);

    return (
        <div className='euphoria-shell min-h-dvh text-foreground lg:flex'>
            {videoUrl ? <video className='euphoria-background-media' src={videoUrl} autoPlay muted loop playsInline aria-hidden='true' /> : settings.backgroundImage ? <img className='euphoria-background-media' src={settings.backgroundImage} alt='' aria-hidden='true' /> : null}
            <SpinnerOverlay visible={model.signingOut} fixed />
            {drawerOpen && <button type='button' className='fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden' aria-label='Close navigation' onClick={() => setDrawerOpen(false)} />}
            <aside id='euphoria-navigation' className={cn('euphoria-glass fixed inset-y-3 left-3 z-50 flex w-[min(19rem,calc(100vw-1.5rem))] flex-col overflow-y-auto rounded-3xl p-4 transition-transform duration-200 lg:sticky lg:top-3 lg:ml-3 lg:mt-3 lg:h-[calc(100dvh-1.5rem)] lg:w-sidebar lg:translate-x-0', drawerOpen ? 'translate-x-0' : '-translate-x-[calc(100%+1rem)] lg:translate-x-0')}>
                <div className='flex h-14 items-center justify-between gap-3 px-2'>
                    <PanelLink destination={{ to: '/' }} className='flex min-w-0 items-center gap-3 font-semibold text-foreground no-underline'>
                        {brand.logoUrl ? <img src={brand.logoUrl} alt='' className='size-9 rounded-xl object-contain' /> : <span className='grid size-9 place-items-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-lg shadow-primary/20'>E</span>}
                        <span className='truncate'>{brand.name}</span>
                    </PanelLink>
                    <button type='button' onClick={() => setDrawerOpen(false)} className='grid size-9 place-items-center rounded-xl text-muted-foreground hover:bg-sidebar-accent lg:hidden' aria-label='Close navigation'><X size={18} aria-hidden /></button>
                </div>
                <nav aria-label='Main navigation' className='mt-7 flex flex-col gap-1'>
                    <p className='mb-2 px-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground'>Workspace</p>
                    <Slot name='nav.items.before' />
                    {model.links.map((item) => <PanelLink key={item.id} destination={item.destination} exact={item.exact} className={linkClass}><NamedIcon name={item.icon} size={17} aria-hidden /><span className='truncate'>{item.label}</span></PanelLink>)}
                    <Slot name='nav.items.after' />
                </nav>
                <AreaNavigation area={model.area} />
                <div className='mt-6'><View name='app.search' className={cn(linkClass, 'w-full justify-start')} /></div>
                <div className='euphoria-glass mt-auto flex items-center gap-3 rounded-2xl p-3'>
                    <Avatar name={user.username} image={user.avatar ?? undefined} size={36} />
                    <div className='min-w-0 flex-1'><p className='truncate text-sm font-medium'>{user.username}</p><p className='truncate text-xs text-muted-foreground'>{user.rootAdmin ? 'Administrator' : 'Panel account'}</p></div>
                    <button type='button' aria-label='Sign out' onClick={model.signOut} className='grid size-9 shrink-0 place-items-center rounded-xl text-muted-foreground transition hover:bg-destructive/15 hover:text-destructive'><LogOut size={17} aria-hidden /></button>
                </div>
            </aside>
            <div className='min-w-0 flex-1'>
                {settings.announcement && !announcementDismissed && <div className='flex items-center gap-3 border-b border-primary/25 bg-primary/10 px-4 py-2.5 text-sm text-foreground sm:px-7' role='status'><Megaphone size={17} className='shrink-0 text-primary' aria-hidden /><p className='min-w-0 flex-1'>{settings.announcement}</p><button type='button' className='grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition hover:bg-background/50 hover:text-foreground' aria-label='Dismiss announcement' onClick={() => { setAnnouncementDismissed(true); try { sessionStorage.setItem('euphoria-dismissed-announcement', settings.announcement); } catch { /* Storage is optional. */ } }}><X size={16} aria-hidden /></button></div>}
                <header className='sticky top-0 z-30 flex h-[4.5rem] items-center gap-3 border-b border-border/70 bg-background/75 px-4 backdrop-blur-xl sm:px-7'>
                    <button type='button' aria-expanded={drawerOpen} aria-controls='euphoria-navigation' onClick={() => setDrawerOpen(true)} className='grid size-10 place-items-center rounded-xl border border-border bg-card text-foreground hover:bg-accent lg:hidden'><Menu size={19} aria-hidden /><span className='sr-only'>Open navigation</span></button>
                    <p className='min-w-0 flex-1 truncate text-sm font-medium text-muted-foreground'>{brand.name}</p>
                    <div className='hidden items-center gap-2 sm:flex'><span className='size-2 rounded-full bg-success' /><span className='text-xs text-muted-foreground'>Services online</span></div>
                    <Avatar name={user.username} image={user.avatar ?? undefined} size={34} />
                </header>
                <Main className='min-w-0 px-3 py-5 sm:px-6 sm:py-7 xl:px-9'><div className='mx-auto w-full max-w-[var(--layout-content-width)]'>{children}</div></Main>
            </div>
        </div>
    );
}
