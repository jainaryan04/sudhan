'use client';

import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
    
    {/* Main Grid */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
      
      {/* Company Info */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="font-bold text-white text-lg">
            Sudhan Polymers
          </span>
        </div>

        <p className="text-sm text-gray-400 mb-5 leading-relaxed">
          Premium industrial solutions and products for manufacturing and
          construction sectors.
        </p>

        {/* Social Links Below Company Name */}
        <div className="flex gap-3">
          {/* <a
            href="#"
            className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a> */}

          <a
            href="https://www.facebook.com/sudhanPolymers/"
            className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
            aria-label="Facebook"
            target="_blank"
  rel="noopener noreferrer"
          >
            
            <FaFacebookF size={18} />
          </a>

          {/* <a
            href="#"
            className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
            aria-label="Twitter"
          >
            <Twitter size={18} />
          </a> */}

          <a
  href="https://www.instagram.com/sudhanpolymers/"
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-lg bg-slate-800 hover:bg-orange-600 transition-colors"
  aria-label="Instagram"
>
  <FaInstagram size={18} />
</a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="font-semibold text-white mb-4">Quick Links</h3>

        <ul className="space-y-2 text-sm">
          <li>
            <Link
              href="/"
              className="hover:text-orange-400 transition-colors"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/categories"
              className="hover:text-orange-400 transition-colors"
            >
              Products
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className="hover:text-orange-400 transition-colors"
            >
              Contact
            </Link>
          </li>

          <li>
            <Link
              href="/#about"
              className="hover:text-orange-400 transition-colors"
            >
              About
            </Link>
          </li>
        </ul>
      </div>

      {/* Contact Info - Double Width */}
      <div className="md:col-span-2">
        <h3 className="font-semibold text-white mb-4">Contact</h3>

        <div className="space-y-4 text-sm">
          
          {/* Phone Numbers */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Phone
                size={18}
                className="text-orange-400 mt-0.5 flex-shrink-0"
              />
              <span>+91 8552003300</span>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                size={18}
                className="text-orange-400 mt-0.5 flex-shrink-0"
              />
              <span>+91 8552006666</span>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <Mail
              size={18}
              className="text-orange-400 mt-0.5 flex-shrink-0"
            />
            <span>sudhanpolymers@gmail.com</span>
          </div>

          {/* Address */}
          <div className="flex items-start gap-3">
            <MapPin
              size={18}
              className="text-orange-400 mt-1 flex-shrink-0"
            />

            <div className="space-y-3 leading-relaxed">
              <p>
                <span className="font-semibold text-white">
                  Showroom 1:
                </span>{" "}
                D-94, MIDC Area, Near Gopal Dal Mill, Jalgaon
              </p>

              <p>
                <span className="font-semibold text-white">
                  Showroom 2:
                </span>{" "}
                Plot No. 77, Chincholi Shivar, Opposite Buldhana Urban
                Warehouse, Near Jalgaon Airport,
                Jalgaon-Aurangabad Highway, Jalgaon
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-sm text-gray-400">
        &copy; {currentYear} Sudhan Polymers. All rights reserved.
      </p>

      {/* <div className="flex gap-6 text-sm">
        <Link
          href="#"
          className="text-gray-400 hover:text-orange-400 transition-colors"
        >
          Privacy Policy
        </Link>

        <Link
          href="#"
          className="text-gray-400 hover:text-orange-400 transition-colors"
        >
          Terms & Conditions
        </Link>
      </div> */}
    </div>
  </div>
</footer>
  );
}
