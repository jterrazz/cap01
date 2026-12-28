import { useMemo, useSyncExternalStore } from 'react';

import { workspaceSession } from './workspace-session';

export function useWorkspace() {
    const session = useMemo(() => workspaceSession(() => globalThis.localStorage), []);
    const snapshot = useSyncExternalStore(session.subscribe, session.snapshot, session.initial);
    return { ...snapshot, update: session.update };
}
