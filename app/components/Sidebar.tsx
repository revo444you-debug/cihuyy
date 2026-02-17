import React from 'react'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-screen overflow-y-auto">
      <div className="p-3">
        {/* Main Navigation */}
        <div className="space-y-1 mb-4">
          <a href="#" className="flex items-center space-x-6 px-3 py-2 text-sm hover:bg-gray-100 rounded-lg bg-gray-100">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            <span className="font-medium">Home</span>
          </a>
          <a href="#" className="flex items-center space-x-6 px-3 py-2 text-sm hover:bg-gray-100 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 110 2h-1v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6H3a1 1 0 110-2h4z" />
            </svg>
            <span>Shorts</span>
          </a>
          <a href="#" className="flex items-center space-x-6 px-3 py-2 text-sm hover:bg-gray-100 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 110 2h-1v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6H3a1 1 0 110-2h4z" />
            </svg>
            <span>Subscription</span>
          </a>
        </div>

        <hr className="my-4" />

        {/* You section */}
        <div className="space-y-1 mb-4">
          <div className="flex items-center space-x-6 px-3 py-2 text-sm font-medium">
            <span>You</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </aside>
  )
}