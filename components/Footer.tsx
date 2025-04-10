import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#D3DCE7] pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and Description */}
          <div>
            <div className="mb-6">
              <h2 className="text-3xl font-semibold text-[#1A202C]">Logo</h2>
            </div>
            <p className="text-[#1A202C] mb-6 max-w-xs">
              Our vision is to provide convenience and help increase your sales business.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#1A202C] flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1A202C] flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1A202C] flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-[#1A202C]">About</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-[#1A202C] hover:underline">How it works</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Featured</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Partnership</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Business Relation</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-[#1A202C]">Community</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-[#1A202C] hover:underline">Events</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Blog</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Podcast</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Invite a friend</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-[#1A202C]">Socials</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-[#1A202C] hover:underline">Discord</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Instagram</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Twitter</Link></li>
              <li><Link href="#" className="text-[#1A202C] hover:underline">Facebook</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(72,98,132,0.16)] pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#1A202C] mb-4 md:mb-0">©2022 Company Name. All rights reserved</p>
          <div className="flex space-x-6">
            <Link href="#" className="text-[#1A202C] hover:underline">Terms & Condition</Link>
            <Link href="#" className="text-[#1A202C] hover:underline">Privacy & Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
