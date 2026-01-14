"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { useAuth } from '@/src/context/AuthContext';

function Navigation(): React.ReactNode {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (path: string) => pathname === path;

  const closeMenu = () => setIsOpen(false);

  return (
    <div className='bg-red-500 w-full sticky top-0 z-50'>
      <nav className='mx-auto max-w-7xl'>
        <div className='flex justify-between p-6 items-center'>
          {/* Logo */}
          <Link href="/" className='font-bold text-2xl hover:opacity-80 transition-opacity'>
            Legal Generator
          </Link>

          {/* Desktop Menu */}
          <ul className='gap-8 font-bold hidden md:flex items-center'>
            <li>
              <Link 
                href="/" 
                className={`hover:text-white transition-colors ${isActive('/') ? 'text-white underline' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/generate/privacy-policy" 
                className={`hover:text-white transition-colors ${isActive('/generate/privacy-policy') ? 'text-white underline' : ''}`}
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link 
                href="/generate/terms-and-conditions" 
                className={`hover:text-white transition-colors ${isActive('/generate/terms-and-conditions') ? 'text-white underline' : ''}`}
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link 
                href="/faq" 
                className={`hover:text-white transition-colors ${isActive('/faq') ? 'text-white underline' : ''}`}
              >
                FAQ
              </Link>
            </li>
            {user ? (
              <>
                <li className='text-white'>
                  Welcome, <span className='font-bold'>{user.name}</span>
                </li>
                <li>
                  <Link 
                    href="/dashboard" 
                    className={`hover:text-white transition-colors ${isActive('/dashboard') ? 'text-white underline' : ''}`}
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button onClick={logout} className='bg-red-700 px-5 py-2 rounded hover:bg-red-800 transition-colors'>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link href="/auth/login">
                  <button className='bg-green-600 px-5 py-2 rounded hover:bg-green-700 transition-colors'>
                    Login
                  </button>
                </Link>
              </li>
            )}
          </ul>

          {/* Mobile Hamburger */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden focus:outline-none'
            aria-label='Toggle menu'
            aria-expanded={isOpen}
          >
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              {isOpen ? (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
              ) : (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <ul className='md:hidden bg-red-600 pb-4 space-y-3 px-6 font-bold'>
            <li>
              <Link 
                href="/" 
                onClick={closeMenu}
                className={`block py-2 hover:text-white transition-colors ${isActive('/') ? 'text-white underline' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/generate/privacy-policy" 
                onClick={closeMenu}
                className={`block py-2 hover:text-white transition-colors ${isActive('/generate/privacy-policy') ? 'text-white underline' : ''}`}
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link 
                href="/generate/terms-and-conditions" 
                onClick={closeMenu}
                className={`block py-2 hover:text-white transition-colors ${isActive('/generate/terms-and-conditions') ? 'text-white underline' : ''}`}
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link 
                href="/faq" 
                onClick={closeMenu}
                className={`block py-2 hover:text-white transition-colors ${isActive('/faq') ? 'text-white underline' : ''}`}
              >
                FAQ
              </Link>
            </li>
            {user ? (
              <>
                <li className='text-white py-2'>
                  Welcome, <span className='font-bold'>{user.name}</span>
                </li>
                <li>
                  <Link 
                    href="/dashboard" 
                    onClick={closeMenu}
                    className={`block py-2 hover:text-white transition-colors ${isActive('/dashboard') ? 'text-white underline' : ''}`}
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button onClick={() => { logout(); closeMenu(); }} className='bg-red-700 w-full px-5 py-2 rounded hover:bg-red-800 transition-colors'>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link href="/auth/login" onClick={closeMenu}>
                  <button className='bg-green-600 w-full px-5 py-2 rounded hover:bg-green-700 transition-colors'>
                    Login
                  </button>
                </Link>
              </li>
            )}
          </ul>
        )}
      </nav>
    </div>
  );
}

export default Navigation;

