import { useEffect, useState } from 'react';

export function useHash(): string {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export interface Route {
  segments: string[];
  query: URLSearchParams;
}

export function parseRoute(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '');
  const [path, qs] = clean.split('?');
  return { segments: path.split('/').filter(Boolean), query: new URLSearchParams(qs ?? '') };
}
