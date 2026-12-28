import { describe, expect, test, vi } from 'vitest';

import { emptyWorkspace } from '../../domain/workspace';
import { workspaceSession } from '../workspace-session';

const stored = { ...emptyWorkspace, goal: 'Read one page' };
const changed = { ...stored, goal: 'Read two pages' };

describe('workspace-session', () => {
    test('hydrates once when the browser requests its first snapshot', () => {
        // Given - the server knows nothing about the document stored in this browser
        const getItem = vi.fn<(key: string) => string>().mockReturnValue(JSON.stringify(stored));
        const setItem = vi.fn<(key: string, value: string) => void>();
        const session = workspaceSession(() => ({ getItem, setItem }));
        expect(session.initial()).toStrictEqual({
            ready: false,
            notice: '',
            workspace: emptyWorkspace,
        });
        expect(getItem.mock.calls).toStrictEqual([]);

        // When - the browser requests the same snapshot twice
        const snapshot = session.snapshot();

        // Then - both reads return the same document
        expect(session.snapshot()).toBe(snapshot);
        expect(snapshot).toStrictEqual({ ready: true, notice: '', workspace: stored });
        expect(getItem.mock.calls).toStrictEqual([['cap01-workspace-v1']]);
    });

    test('publishes an edit and drops the subscription on unmount', () => {
        // Given - a subscribed view and writable storage
        const setItem = vi.fn<(key: string, value: string) => void>();
        const session = workspaceSession(() => ({ getItem: () => null, setItem }));
        const listener = vi.fn<() => void>();
        const unsubscribe = session.subscribe(listener);

        // When - an edit is made on either side of the unsubscribe
        session.update(changed);
        unsubscribe();
        session.update(stored);

        // Then - every edit reaches storage and only the subscribed edit triggers a render
        expect(setItem.mock.calls).toStrictEqual([
            ['cap01-workspace-v1', JSON.stringify(changed)],
            ['cap01-workspace-v1', JSON.stringify(stored)],
        ]);
        expect(listener.mock.calls).toStrictEqual([[]]);
        expect(session.snapshot().workspace).toStrictEqual(stored);
    });

    test('keeps a damaged document intact while accepting edits for this session', () => {
        // Given - storage contains a document the application cannot read
        const setItem = vi.fn<(key: string, value: string) => void>();
        const session = workspaceSession(() => ({ getItem: () => 'bad data', setItem }));

        // When - the user edits the empty workspace
        expect(session.snapshot()).toStrictEqual({
            ready: true,
            workspace: emptyWorkspace,
            notice: 'Your saved workspace could not be loaded. Changes will stay in this session.',
        });
        session.update(changed);

        // Then - the edit is visible and the original saved document is untouched
        expect(session.snapshot()).toStrictEqual({
            notice: 'Your saved workspace could not be loaded. Changes will stay in this session.',
            ready: true,
            workspace: changed,
        });
        expect(setItem.mock.calls).toStrictEqual([]);
    });

    test('retains the last edit after storage refuses a write', () => {
        // Given - a full browser quota
        const setItem = vi.fn<(key: string, value: string) => void>().mockImplementation(() => {
            throw new Error('Full');
        });
        const session = workspaceSession(() => ({ getItem: () => null, setItem }));

        // When - the user tries two edits
        session.update(stored);
        session.update(changed);

        // Then - later edits stay local to the session
        expect(session.snapshot()).toStrictEqual({
            notice: 'Browser storage is unavailable. Changes will stay in this session.',
            ready: true,
            workspace: changed,
        });
        expect(setItem.mock.calls).toStrictEqual([['cap01-workspace-v1', JSON.stringify(stored)]]);
    });
});
