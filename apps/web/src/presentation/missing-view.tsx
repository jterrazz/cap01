import { Link } from 'react-router';

export function MissingView() {
    return (
        <main className="workspace-content">
            <h1>This page is not available.</h1>
            <p>
                <Link to="/">Back to cap01</Link>
            </p>
        </main>
    );
}
