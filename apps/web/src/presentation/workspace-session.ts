import { emptyWorkspace, parseWorkspace } from '../domain/workspace';
import type { Workspace } from '../domain/workspace';

const key = 'cap01-workspace-v1';
type StorageAccess = () => Pick<Storage, 'getItem' | 'setItem'>;
type Snapshot = { ready: boolean; workspace: Workspace; notice: string };

const initial: Snapshot = { ready: false, workspace: emptyWorkspace, notice: '' };

function read(storage: StorageAccess): Snapshot {
    try {
        return { workspace: parseWorkspace(storage().getItem(key)), notice: '', ready: true };
    } catch {
        return {
            workspace: emptyWorkspace,
            notice: 'Your saved workspace could not be loaded. Changes will stay in this session.',
            ready: true,
        };
    }
}

export function workspaceSession(storage: StorageAccess) {
    const listeners = new Set<() => void>();
    let current: Snapshot | undefined;
    function snapshot() {
        current ??= read(storage);
        return current;
    }
    function subscribe(listener: () => void) {
        listeners.add(listener);
        return () => {
            listeners.delete(listener);
        };
    }
    function update(workspace: Workspace) {
        let { notice } = snapshot();
        if (!notice) {
            try {
                storage().setItem(key, JSON.stringify(workspace));
            } catch {
                notice = 'Browser storage is unavailable. Changes will stay in this session.';
            }
        }
        current = { ready: true, workspace, notice };
        for (const listener of listeners) {
            listener();
        }
    }
    return { initial: () => initial, snapshot, subscribe, update };
}
