import React from 'react';

export default function CoverPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="bg-[#0F172A] text-white py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-[#0F172A] rounded-full mr-3 border-2 border-white"></div>
            <h1 className="text-xl font-semibold">shadcn/ui</h1>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-3xl">
            Beautifully designed components built with RadixUI and Tailwind CSS
          </h2>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-12 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-12">
            {/* Radio Group */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full border border-gray-200"></div>
                <span className="text-sm font-medium">Default</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full border border-gray-200 relative">
                  <div className="absolute inset-1 rounded-full bg-black"></div>
                </div>
                <span className="text-sm font-medium">Comfortable</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full border border-gray-200"></div>
                <span className="text-sm font-medium">Compact</span>
              </div>
            </div>

            {/* Popover */}
            <div className="bg-white border border-gray-200 rounded-md shadow-md p-4 space-y-4">
              <div>
                <h3 className="text-sm font-medium">Dimensions</h3>
                <p className="text-sm text-gray-500">Set the dimensions for the layer.</p>
              </div>
              <div className="space-y-3">
                <div className="space-y-2">
                  <label className="text-xs text-gray-700">Width</label>
                  <div className="border border-gray-300 rounded-md p-2 text-sm">100%</div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-700">Max. width</label>
                  <div className="border border-gray-300 rounded-md p-2 text-sm">300px</div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-700">Height</label>
                  <div className="border border-gray-300 rounded-md p-2 text-sm">25px</div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-700">Max. height</label>
                  <div className="border border-gray-300 rounded-md p-2 text-sm">none</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            {/* Switch and Button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-5 bg-black rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span className="text-sm font-medium">Airplane mode</span>
              </div>
              <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium">
                Continue
              </button>
            </div>

            {/* Hover Card */}
            <div className="bg-white border border-gray-200 rounded-md shadow-md p-4 flex">
              <div className="w-10 h-10 bg-gray-500 rounded-full mr-4"></div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold">@nextjs</h3>
                <p className="text-sm text-gray-700">The React Framework - created and maintained by @vercel</p>
                <div className="flex items-center mt-2 text-xs text-gray-500">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span>Joined December 2021</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-gray-100 p-1 rounded-md flex space-x-2">
              <div className="bg-white px-3 py-2 rounded-sm text-sm font-medium">Account</div>
              <div className="px-3 py-2 text-sm font-medium text-gray-600">Password</div>
            </div>

            {/* Dropdown Menu (Simplified) */}
            <div className="bg-white border border-gray-200 rounded-md shadow-md p-2 space-y-1">
              <div className="text-sm text-gray-500 px-2 py-1">My Account</div>
              <div className="h-px bg-gray-100 my-1"></div>
              <div className="flex items-center px-2 py-1 space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
                <span className="text-sm">Profile Item</span>
              </div>
              <div className="flex items-center px-2 py-1 space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                </svg>
                <span className="text-sm">Billing</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto py-8 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 mb-4 md:mb-0">This figma file was made with love by @skirano</p>
        <div className="flex items-center space-x-4">
          <div className="bg-black text-white text-xs px-3 py-1 rounded-md">Beta</div>
          <span className="text-sm">v1.0.0</span>
        </div>
      </footer>
    </div>
  );
}
