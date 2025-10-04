import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'Youtube' },
    { icon: Mail, href: '#', label: 'Email' }
  ];

  const governmentLinks = [
    { title: 'Office of the President', href: 'https://president.gov.ph' },
    { title: 'Office of the Vice President', href: 'https://ovp.gov.ph' },
    { title: 'Senate of the Philippines', href: 'https://senate.gov.ph' },
    { title: 'House of Representatives', href: 'https://congress.gov.ph' },
    { title: 'Supreme Court', href: 'https://sc.judiciary.gov.ph' },
    { title: 'Court of Appeals', href: 'https://ca.judiciary.gov.ph' },
    { title: 'Sandiganbayan', href: 'https://sb.judiciary.gov.ph' }
  ];

  const govPhLinks = [
    { title: 'GOV.PH', href: 'https://www.gov.ph' },
    { title: 'Open Data Portal', href: 'https://data.gov.ph' },
    { title: 'Official Gazette', href: 'https://www.officialgazette.gov.ph' }
  ];

  const partnerLogos = [
    {
      src: 'https://www.deped.gov.ph/wp-content/uploads/2019/04/small_palarong_pambansa_logo-svg-150x150-e1556191647492.png', // Replace with your logo path
      alt: 'Partner Logo 1',
      href: '#' // Optional: Add link if needed
    },
    {
      src: 'https://www.deped.gov.ph/wp-content/uploads/2019/04/small_foi_logo-150x150.png',
      alt: 'Partner Logo 2',
      href: '#'
    },
    {
      src: 'https://www.deped.gov.ph/wp-content/uploads/2019/04/small_pqf-150x150.png',
      alt: 'Partner Logo 3',
      href: '#'
    },
    {
      src: 'https://www.deped.gov.ph/wp-content/uploads/2019/04/small_asean-150x150-e1556191585591.png',
      alt: 'Partner Logo 4',
      href: '#'
    },
    {
      src: 'https://www.deped.gov.ph/wp-content/uploads/2019/04/small_palarong_pambansa_logo-svg-150x150-e1556191647492.png',
      alt: 'Partner Logo 5',
      href: '#'
    }
  ];

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4">Republic of the Philippines</h3>
            <p className="text-sm text-gray-200 mb-4">
              All content is in the public domain unless otherwise stated.
            </p>
            <div className="mt-6">
              <h4 className="font-semibold mb-3">About GOVPH</h4>
              <p className="text-sm text-gray-200">
                Learn more about the Philippine government, its structure, how government works and the people behind it.
              </p>
            </div>
          </div>

          {/* GOV.PH Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Government Portals</h3>
            <ul className="space-y-2">
              {govPhLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-200 hover:text-secondary transition-colors duration-200"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Government Links */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold mb-4">Government Links</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {governmentLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-200 hover:text-secondary transition-colors duration-200"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3 sm:mb-0">Connect With Us</h4>
            </div>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-all duration-200 hover:scale-110"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Logo Placeholders */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {partnerLogos.map((logo, index) => (
              <div
                key={index}
                className="w-24 h-24 bg-white rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
              >
                <img src={logo.src} alt={logo.alt} loading='lazy' className="max-w-full max-h-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary-dark border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-300">
            <p>© {new Date().getFullYear()} Department of Education. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-secondary transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-secondary transition-colors duration-200">
                Terms of Use
              </a>
              <a href="#" className="hover:text-secondary transition-colors duration-200">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}