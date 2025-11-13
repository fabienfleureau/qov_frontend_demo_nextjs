'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav>
      <div className="nav-container">
        <div className="nav-brand">Claude Code</div>
        <div className="nav-links">
          <Link href="/" className={pathname === '/' ? 'active' : ''}>
            Home
          </Link>
          <Link href="/features" className={pathname === '/features' ? 'active' : ''}>
            Features
          </Link>
        </div>
      </div>
    </nav>
  );
}
