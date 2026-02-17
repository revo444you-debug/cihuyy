import React from 'react'

const videos = [
  {
    id: 1,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop',
    duration: '3:45'
  },
  {
    id: 2,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1464822759844-d150baec0494?w=400&h=225&fit=crop',
    duration: '4:12'
  },
  {
    id: 3,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=225&fit=crop',
    duration: '2:58'
  },
  {
    id: 4,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop',
    duration: '5:23'
  },
  {
    id: 5,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=225&fit=crop',
    duration: '3:17'
  },
  {
    id: 6,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&h=225&fit=crop',
    duration: '4:45'
  },
  {
    id: 7,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop',
    duration: '6:12'
  },
  {
    id: 8,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=225&fit=crop',
    duration: '2:34'
  },
  {
    id: 9,
    title: 'Tentang Langit',
    channel: 'Skyphire',
    views: '24rb x ditonton',
    time: '1 minggu lalu',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=225&fit=crop',
    duration: '7:18'
  }
]

export default function VideoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-6 pb-6">
      {videos.map((video) => (
        <div key={video.id} className="cursor-pointer group">
          <div className="relative mb-3">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full aspect-video object-cover rounded-lg group-hover:rounded-none transition-all duration-200"
            />
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
              {video.duration}
            </div>
          </div>
          <div className="flex space-x-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
              S
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm line-clamp-2 mb-1 group-hover:text-blue-600">
                {video.title}
              </h3>
              <p className="text-gray-600 text-xs mb-1">{video.channel}</p>
              <p className="text-gray-600 text-xs">
                {video.views} • {video.time}
              </p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded transition-opacity">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}