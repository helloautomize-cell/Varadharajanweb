'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Phone, Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/site';
import BookLink from '@/components/BookLink';

export default function Header() {
 const [isMenuOpen, setIsMenuOpen] = useState(false);

 const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Specialities', href: '/specialities' },
  { label: 'Blog', href: '/blog' },
  { label: 'Answer Pages', href: '/answers' },
  { label: 'Contact Us', href: '/contact' },
 ];

 return (
  <>
   {/* Utility bar (desktop): emergency line, hours, phone (kit v3, 3.1) */}
   <div className="hidden md:block" style={{ backgroundColor: 'var(--paper-2)', borderBottom: '1px solid var(--line)' }} data-ga-cta-location="header">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="flex items-center justify-between gap-6 py-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
      <p>
       Medical emergency? Call{' '}
       <a href="tel:108" className="font-semibold" style={{ color: '#b42318' }}>108</a> or{' '}
       <a href="tel:112" className="font-semibold" style={{ color: '#b42318' }}>112</a>
      </p>
      <div className="flex items-center gap-6">
       <span className="hidden lg:flex items-center gap-2">
        <Clock size={14} aria-hidden="true" />
        OPD {siteConfig.workingHours}
       </span>
       <a
        href={`tel:${siteConfig.phone}`}
        className="flex items-center gap-2 font-medium"
        style={{ color: 'var(--color-primary-dark)' }}
       >
        <Phone size={14} aria-hidden="true" />
        <span>{siteConfig.displayPhone}</span>
       </a>
      </div>
     </div>
    </div>
   </div>

   {/* Main Header */}
   <header
    className="sticky top-0 z-50"
    style={{
     backgroundColor: 'rgba(248,244,238,0.94)',
     backdropFilter: 'blur(10px)',
     borderBottom: '1px solid var(--line)',
     boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    }}
    data-ga-cta-location="header"
   >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <div className="flex justify-between items-center h-16">
      {/* Logo */}
      <Link href="/" className="flex-shrink-0">
       <Image
        src="/images/logo.png"
        alt={siteConfig.clinicName}
        width={625}
        height={125}
        className="h-10 w-auto"
        sizes="200px"
        preload
       />
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden xl:flex items-center space-x-4 2xl:space-x-6 min-w-0">
       {navLinks.map((link) => (
        <Link
         key={link.href + link.label}
         href={link.href}
         className="text-sm font-medium whitespace-nowrap hover:opacity-80 transition-opacity"
         style={{ color: '#171717' }}
        >
         {link.label}
        </Link>
       ))}
      </nav>

      {/* CTA Button - Desktop */}
      <div className="hidden lg:block flex-shrink-0">
       <BookLink
        from="header"
        className="inline-block px-6 py-2.5 text-white font-medium whitespace-nowrap"
        style={{
         backgroundColor: 'var(--color-primary)',
         borderRadius: 'var(--radius-button)',
        }}
       >
        Book an appointment
       </BookLink>
      </div>

      {/* Mobile Menu Button */}
      <button
       className="xl:hidden inline-flex items-center justify-center p-3 -m-3"
       onClick={() => setIsMenuOpen(!isMenuOpen)}
       aria-label="Toggle menu"
      >
       {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
     </div>
    </div>
   </header>

   {/* Mobile Menu Drawer */}
   {isMenuOpen && (
    <div
     className="fixed inset-0 z-50 xl:hidden"
     style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
     onClick={() => setIsMenuOpen(false)}
    >
     <div
      className="fixed right-0 top-0 h-full w-80 p-6"
      style={{
       backgroundColor: '#ffffff',
      }}
      onClick={(e) => e.stopPropagation()}
      data-ga-cta-location="mobile_menu"
     >
      <div className="flex justify-end mb-8">
       <button
        onClick={() => setIsMenuOpen(false)}
        aria-label="Close menu"
        className="inline-flex items-center justify-center p-3 -m-3"
       >
        <X size={24} />
       </button>
      </div>

      <nav className="flex flex-col space-y-4">
       {navLinks.map((link) => (
        <Link
         key={link.href + link.label}
         href={link.href}
         className="text-lg font-medium py-2 border-b"
         style={{ color: '#171717', borderColor: 'rgba(0,0,0,0.1)' }}
         onClick={() => setIsMenuOpen(false)}
        >
         {link.label}
        </Link>
       ))}
      </nav>

      <div className="mt-8" onClick={() => setIsMenuOpen(false)}>
       <BookLink
        from="mobile_menu"
        className="block w-full px-6 py-3 text-white font-medium text-center"
        style={{
         backgroundColor: 'var(--color-primary)',
         borderRadius: 'var(--radius-button)',
        }}
       >
        Book an appointment
       </BookLink>
      </div>
     </div>
    </div>
   )}
  </>
 );
}