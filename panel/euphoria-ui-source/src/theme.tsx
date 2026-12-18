import type { ReactNode } from 'react';
import { defineTheme, lazyView } from '@pterodactyl/sdk/theme';

function AreaLayout({ children }: { children?: ReactNode }) {
    return <>{children}</>;
}

export default defineTheme({
    views: {
        'layout.app': lazyView(() => import('./views/Shell')),
        'dashboard.serverCard': lazyView(() => import('./views/ServerCard')),
        'layout.account': AreaLayout,
        'layout.server': AreaLayout,
        'layout.admin': AreaLayout,
    },
});
