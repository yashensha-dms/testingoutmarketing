import React from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';

export default function Navbar() {
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Courses', href: '/courses' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <Disclosure as="nav" className="sticky top-0 z-50 bg-[#F5F5F0]/90 backdrop-blur-md border-b border-[#1B4F72]/10 transition-custom">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Brand section */}
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-[#1B4F72] flex items-center justify-center transition-custom group-hover:scale-105 shadow-md shadow-[#1B4F72]/10">
                {/* SVG Logo: Wave + Pencil */}
                <svg className="w-6 h-6 text-[#F5F5F0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 18c4-4 8-4 12 0s8 4 12 0" />
                  <path d="M12 2v10l3-3 3 3V2z" strokeWidth="2" fill="currentColor" />
                </svg>
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-[#1A1A1A] group-hover:text-[#1B4F72] transition-colors">
                Coastline<span className="text-[#F39C12]">.</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-body text-sm font-medium text-[#1A1A1A]/80 hover:text-[#1B4F72] transition-colors py-2 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F39C12] transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#1B4F72] text-[#F5F5F0] font-heading font-semibold text-sm transition-custom hover:bg-[#1B4F72]/90 hover:scale-102 hover:shadow-lg hover:shadow-[#1B4F72]/20"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-xl p-2.5 text-[#1A1A1A]/80 hover:bg-[#1B4F72]/5 hover:text-[#1B4F72] focus:outline-none transition-custom">
              <span className="sr-only">Open main menu</span>
              <svg className="block h-6 w-6 group-data-open:hidden" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
              <svg className="hidden h-6 w-6 group-data-open:block" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </DisclosureButton>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <DisclosurePanel className="md:hidden border-b border-[#1B4F72]/10 bg-[#F5F5F0] transition-custom">
        <div className="space-y-1 px-4 pb-6 pt-2">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1A1A1A] hover:bg-[#1B4F72]/5 hover:text-[#1B4F72] transition-colors"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-4 border-t border-[#1B4F72]/10 mt-4 px-3">
            <a
              href="/contact"
              className="block w-full text-center px-5 py-3 rounded-xl bg-[#1B4F72] text-[#F5F5F0] font-heading font-semibold text-sm transition-custom hover:bg-[#1B4F72]/90"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
