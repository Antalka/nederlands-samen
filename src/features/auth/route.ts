import { useEffect, useState } from 'react';
type Page = 'home' | 'practice' | 'group' | 'profile';
function read(): Page {
  const p = location.hash.slice(2);
  return p === 'practice' || p === 'group' || p === 'profile' ? p : 'home';
}
export function useRoute(): [Page, (p: Page) => void] {
  const [page, setPage] = useState(read);
  useEffect(() => { const change = () => setPage(read()); window.addEventListener('hashchange', change); return () => window.removeEventListener('hashchange', change); }, []);
  return [page, p => { location.hash = '/' + p; setPage(p); window.scrollTo(0, 0); }];
}
