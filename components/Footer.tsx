'use client';

import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  
} from "lucide-react";
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600">
                <span className="text-lg font-bold text-white">SI</span>
              </div>
              <span className="font-bold text-white text-lg">Sudhan Polymers</span>
            </div>
            <p className="text-sm text-gray-400">
              Premium industrial solutions and products for manufacturing and construction sectors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-orange-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-orange-400 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-orange-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-orange-400 transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-orange-400 mt-0.5" />
                <span>+91 XXXXX XXXXX</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-orange-400 mt-0.5" />
                <span>info@sudhaindustries.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-400 mt-0.5" />
                <span>Location Details</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
                aria-label="LinkedIn"
              >
                {/* <LinkedinIcon size={20} /> */}
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
                aria-label="Facebook"
              >
                {/* <Facebook size={20} /> */}
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
                aria-label="Twitter"
              >
                {/* <Twitter size={20} /> */}
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
                aria-label="Instagram"
              >
                {/* <Instagram size={20} /> */}
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Sudhan Polymers. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
