import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-[#F5F5F0]/80 pt-16 pb-8 border-t border-[#1B4F72]/20 font-body">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand/About Column */}
          <div className="space-y-4">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#F39C12] flex items-center justify-center">
                <svg className="w-5 h-5 text-[#1A1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 18c4-4 8-4 12 0s8 4 12 0" />
                  <path d="M12 2v10l3-3 3 3V2z" strokeWidth="2" fill="currentColor" />
                </svg>
              </div>
              <span className="font-heading text-lg font-bold tracking-tight text-[#F5F5F0]">
                Coastline<span className="text-[#F39C12]">.</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#F5F5F0]/60">
              Brands That Move People. Full-service digital marketing agency based in Kochi, Kerala. Crafting identities, growing businesses.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-heading text-[#F5F5F0] font-semibold text-sm tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-[#F39C12] transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-[#F39C12] transition-colors">About</a></li>
              <li><a href="/courses" className="hover:text-[#F39C12] transition-colors">Courses</a></li>
              <li><a href="/blog" className="hover:text-[#F39C12] transition-colors">Blog</a></li>
              <li><a href="/contact" className="hover:text-[#F39C12] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-heading text-[#F5F5F0] font-semibold text-sm tracking-wider uppercase mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-[#F5F5F0]/60">
              <li>Social Media Management</li>
              <li>Performance Marketing</li>
              <li>Brand Identity & Design</li>
              <li>Video Production</li>
              <li>SEO & Content Marketing</li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3 text-sm">
            <h4 className="font-heading text-[#F5F5F0] font-semibold text-sm tracking-wider uppercase mb-4">Contact</h4>
            <p className="text-[#F5F5F0]/60">
              3rd Floor, Nucleus Mall Road,<br />
              Kaloor, Kochi, Kerala — 682017
            </p>
            <p>
              <span className="text-[#F5F5F0]/60">Phone: </span>
              <a href="tel:+919847055213" className="hover:text-[#F39C12] transition-colors">+91 98470 55213</a>
            </p>
            <p>
              <span className="text-[#F5F5F0]/60">Email: </span>
              <a href="mailto:hello@coastlinecreative.in" className="hover:text-[#F39C12] transition-colors">hello@coastlinecreative.in</a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F5F5F0]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F5F5F0]/40">
          <p>© {currentYear} Coastline Creative Co. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://instagram.com/coastlinecreative.co" target="_blank" rel="noopener noreferrer" className="hover:text-[#F39C12] transition-colors">Instagram</a>
            <a href="https://linkedin.com/company/coastlinecreative" target="_blank" rel="noopener noreferrer" className="hover:text-[#F39C12] transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
