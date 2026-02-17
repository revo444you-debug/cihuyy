import React from 'react'

const categories = [
  'All',
  'Music',
  'Mixes',
  'Playlist',
  'Indie pop music',
  'Indie rock',
  'Pop Rock',
  'Albums',
  'Live',
  'Gaming'
]

export default function CategoryTabs() {
  return (
    <div className="flex space-x-3 px-6 py-4 overflow-x-auto">
      {categories.map((category, index) => (
        <button
          key={category}
          className={`px-3 py-1 rounded-lg text-sm whitespace-nowrap ${
            index === 0
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}