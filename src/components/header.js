'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ApplyNow from './applyNow';

const BORROW_SMART_PATHS = ['/overview', '/cash-out-refinance', '/lease-buyout'];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [borrowHover, setBorrowHover] = useState(false);
  const [borrowFocused, setBorrowFocused] = useState(false);
  const [borrowSuppressed, setBorrowSuppressed] = useState(false);
  const burgerRef = useRef(null);
  const borrowTriggerRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);
  const pathname = usePathname();
  const isActive = (href) => pathname === href;
  const navClass = (href) => (isActive(href) ? 'text-silk' : undefined);
  const borrowExpanded = borrowHover || (borrowFocused && !borrowSuppressed);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function onKeyDown(event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setMenuOpen(false);
      burgerRef.current?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="masthead flex justify-center weight-500">
      <div className="flex space-between align-center w-100 max-1400">
        <div className="flex-1">
          <Link href="/" aria-label="Rizz Lending home"><div className='logo--main' /></Link>
        </div>
        <nav className="nav-links flex gap-30">
          <div
            className="modal-parent pos-rel"
            data-suppressed={borrowSuppressed ? '' : undefined}
            onMouseEnter={() => setBorrowHover(true)}
            onMouseLeave={() => setBorrowHover(false)}
            onFocus={() => setBorrowFocused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setBorrowFocused(false);
                setBorrowSuppressed(false);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                setBorrowSuppressed(true);
                borrowTriggerRef.current?.focus();
                return;
              }
              if (event.target !== borrowTriggerRef.current) return;
              if (event.key === ' ') {
                event.preventDefault();
                if (!borrowExpanded) setBorrowSuppressed(false);
                return;
              }
              if (event.key === 'Enter' && !borrowExpanded) {
                event.preventDefault();
                setBorrowSuppressed(false);
              }
            }}
          >
            <Link ref={borrowTriggerRef} className={`flex align-center${BORROW_SMART_PATHS.includes(pathname) ? ' text-silk' : ''}`} href="/overview" aria-haspopup="true" aria-expanded={borrowExpanded} aria-controls="borrow-smart-menu">Borrow Smart<ChevronDown size={14} /></Link>
            <div id="borrow-smart-menu" className="nav-modal" aria-hidden={!borrowExpanded}>
              <Link className={navClass('/overview')} href="/overview" tabIndex={borrowExpanded ? undefined : -1}><span>Overview</span></Link>
              <Link className={navClass('/cash-out-refinance')} href="/cash-out-refinance" tabIndex={borrowExpanded ? undefined : -1}><span>Cash-Out Refinance</span></Link>
              <Link className={navClass('/lease-buyout')} href="/lease-buyout" tabIndex={borrowExpanded ? undefined : -1}><span>Lease Buyout</span></Link>
            </div>
          </div>
          <Link className={navClass('/vehicles')} href="/vehicles">Vehicles</Link>
          <Link className={navClass('/hypercar')} href="/hypercar">Hypercar</Link>
          <Link className={navClass('/eligibility')} href="/eligibility">Eligibility</Link>
          <Link className={navClass('/dealers')} href="/dealers">Dealers</Link>
          <Link className={navClass('/partners')} href="/partners">Partners</Link>
          <Link className={navClass('/about')} href="/about">About</Link>
        </nav>
        <div className="flex-1 flex justify-end align-center gap-20">
          <Link className="account flex align-center gap-5" href="https://rizzlending.accountportalonline.com/">
            <Globe size={14} />
            My Account
          </Link>
          <ApplyNow className='m-hide' />
          <button ref={burgerRef} type="button" className="burger" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div className={`mobile-menu flex flex-col${menuOpen ? ' open' : ''}`}>
        <Link href="/overview" onClick={closeMenu}>Borrow Smart</Link>
        <Link href="/cash-out-refinance" onClick={closeMenu}>— Cash-Out Refinance</Link>
        <Link href="/lease-buyout" onClick={closeMenu}>— Lease Buyout</Link>
        <Link href="/vehicles" onClick={closeMenu}>Vehicles</Link>
        <Link href="/hypercar" onClick={closeMenu}>Hypercar</Link>
        <Link href="/eligibility" onClick={closeMenu}>Eligibility</Link>
        <Link href="/dealers" onClick={closeMenu}>Dealers</Link>
        <Link href="/partners" onClick={closeMenu}>Partners</Link>
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link href="https://rizzlending.accountportalonline.com/" onClick={closeMenu}>My Account</Link>
        <ApplyNow className="button-1 w-100" onClick={closeMenu} />
      </div>
    </header>
  );
}
