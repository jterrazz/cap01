import { data, useLoaderData } from 'react-router';

import { CapApp } from '../../presentation/cap-app';
import { MissingView } from '../../presentation/missing-view';

const views = new Set([
    'mobile',
    'today',
    'overview',
    'goals',
    'journal',
    'coach',
    'insights',
    'mind',
    'health',
    'work',
]);
export function loader({ params }: { params: { view?: string } }) {
    return params.view !== undefined && views.has(params.view)
        ? params.view
        : data(null, { status: 404 });
}

export default function WorkspaceView() {
    const view = useLoaderData<typeof loader>();
    return view === null ? <MissingView /> : <CapApp key={view} view={view} />;
}
