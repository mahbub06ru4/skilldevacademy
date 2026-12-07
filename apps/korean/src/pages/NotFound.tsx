import { Link } from 'react-router-dom';
import { ErrorState } from '@/components/ui/states';

export function NotFound() {
  return (
    <>
      <h1 className="sr-only">Page not found</h1>
      <ErrorState title="Page not found">
        <Link className="inline-flex min-h-6 items-center underline" to="/">Back to home</Link>
      </ErrorState>
    </>
  );
}
