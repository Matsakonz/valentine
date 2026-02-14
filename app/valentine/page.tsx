'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Valentine() {
  const [images, setImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [showFullScreen, setShowFullScreen] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    // Generate image paths based on month-based naming convention
    // Format: month.number (e.g., 0.1, 0.2, 1.1, 1.2, etc.)
    // 0=Feb, 1=Jun, 2=Sep, 3=Oct, 4=Nov, 5=Dec, 6=Jan, 7=Special
    const coupleImages = [];
    
    // Generate image paths for each month
    const monthImageCounts = [2, 1, 3, 6, 7, 7, 2, 2]; // 0=Feb:2, 1=Jun:1, 2=Sep:3, 3=Oct:6, 4=Nov:7, 5=Dec:7, 6=Jan:2, 7=Special:2
    
    for (let month = 0; month <= 7; month++) {
      let monthName = '';
      switch(month) {
        case 0: monthName = 'February'; break;
        case 1: monthName = 'June'; break;
        case 2: monthName = 'September'; break;
        case 3: monthName = 'October'; break;
        case 4: monthName = 'November'; break;
        case 5: monthName = 'December'; break;
        case 6: monthName = 'January'; break;
        case 7: monthName = 'Special'; break;
      }
      
      // Generate specific number of images for each month
      const imageCount = monthImageCounts[month];
      for (let num = 1; num <= imageCount; num++) {
        coupleImages.push({
          path: `/img/couple/${month}.${num}.jpg`,
          month: monthName,
          monthNum: month,
          imageNum: num
        });
      }
    }
    
    // Sort by month then by image number
    coupleImages.sort((a, b) => {
      if (a.monthNum !== b.monthNum) {
        return a.monthNum - b.monthNum;
      }
      return a.imageNum - b.imageNum;
    });
    
    setImages(coupleImages.map(img => img.path));
    setIsLoading(false);
  }, []);

  // Auto-slide effect
  useEffect(() => {
    if (!isAutoPlaying || images.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds
    
    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const nextImage = () => {
    setIsAutoPlaying(false); // Pause auto-play when user navigates
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setIsAutoPlaying(false); // Pause auto-play when user navigates
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const handleImageClick = () => {
    setShowFullScreen(true);
    setIsAutoPlaying(false);
  };

  const closeFullScreen = () => {
    setShowFullScreen(false);
  };

  const showVideoPopup = () => {
    setShowVideo(true);
  };

  const handleVideoError = (e: any) => {
    console.error('Video loading error:', e);
    // Try to show an error message or fallback
  };

  const getCurrentMonth = () => {
    const currentPath = images[currentIndex];
    const match = currentPath.match(/\/img\/couple\/(\d+)\.(\d+)\.jpg/);
    if (match) {
      const monthNum = parseInt(match[1]);
      const imageNum = parseInt(match[2]);
      let monthName = '';
      switch(monthNum) {
        case 0: monthName = 'February'; break;
        case 1: monthName = 'June'; break;
        case 2: monthName = 'September'; break;
        case 3: monthName = 'October'; break;
        case 4: monthName = 'November'; break;
        case 5: monthName = 'December'; break;
        case 6: monthName = 'January'; break;
        case 7: monthName = 'Special'; break;
        default: monthName = 'Unknown'; break;
      }
      return { monthName, imageNum, monthNum };
    }
    return { monthName: 'Unknown', imageNum: 0, monthNum: -1 };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="flex justify-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-pink-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <p className="text-pink-600 font-semibold">Loading our memories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold text-pink-600 mb-2" style={{ fontFamily: 'Tiny5, monospace' }}>
            Our Love Story
          </h1>
          <p className="text-sm sm:text-base text-pink-500">A journey through our memories together</p>
        </div>

        {/* Image Container */}
        <div className="relative bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="aspect-video relative cursor-pointer" onClick={handleImageClick}>
            <Image
              src={images[currentIndex]}
              alt={`Memory ${currentIndex + 1}`}
              fill
              className="object-cover"
              onError={(e) => {
                // Fallback for missing images
                const target = e.target as HTMLImageElement;
                target.src = `https://picsum.photos/seed/valentine${currentIndex}/800/600.jpg`;
              }}
            />
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-pink-600 rounded-full p-2 sm:p-3 shadow-lg transition-colors"
          >
            <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={nextImage}
            className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-pink-600 rounded-full p-2 sm:p-3 shadow-lg transition-colors"
          >
            <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Image Counter and Controls */}
        <div className="text-center mt-4 sm:mt-6">
          <p className="text-pink-600 font-medium text-sm sm:text-base">
            {getCurrentMonth().monthName} - Photo {getCurrentMonth().imageNum}
          </p>
          <p className="text-pink-500 text-xs sm:text-sm">
            {currentIndex + 1} / {images.length}
          </p>
          
          {/* Auto-play Controls */}
          <div className="flex justify-center items-center space-x-4 mt-4">
            <button
              onClick={toggleAutoPlay}
              className="px-4 py-2 bg-pink-200 hover:bg-pink-300 text-pink-700 rounded-full transition-colors text-sm sm:text-base"
            >
              {isAutoPlaying ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              onClick={showVideoPopup}
              className="px-4 py-2 bg-purple-200 hover:bg-purple-300 text-purple-700 rounded-full transition-colors text-sm sm:text-base"
            >
              🎬 Video
            </button>
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-4 sm:mt-6 overflow-x-auto py-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsAutoPlaying(false); // Pause auto-play when user clicks thumbnail
              }}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors flex-shrink-0 ${
                index === currentIndex ? 'bg-pink-600' : 'bg-pink-300 hover:bg-pink-400'
              }`}
            />
          ))}
        </div>

        {/* Navigation Hints */}
        <div className="text-center mt-4 sm:mt-6 text-pink-500 text-xs sm:text-sm">
          <p>Use arrow keys, swipe, or click buttons to navigate</p>
        </div>
      </div>

      {/* Full Screen Modal */}
      {showFullScreen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4" onClick={closeFullScreen}>
          <div className="relative max-w-6xl max-h-full">
            <img
              src={images[currentIndex]}
              alt={`Memory ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={closeFullScreen}
              className="absolute top-4 right-4 bg-white text-pink-600 rounded-full p-2 shadow-lg hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Navigation in full screen */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white text-pink-600 rounded-full p-3 shadow-lg hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (currentIndex === images.length - 1) {
                  showVideoPopup();
                } else {
                  nextImage();
                }
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white text-pink-600 rounded-full p-3 shadow-lg hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Video Popup */}
      {showVideo && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full text-center">
            <h2 className="text-3xl font-bold text-pink-600 mb-6" style={{ fontFamily: 'Tiny5, monospace' }}>
              I LOVE YOU
            </h2>
            <div className="aspect-video mb-6 relative">
              <video
                controls
                className="w-full h-full object-cover rounded-lg z-10"
                playsInline
                onError={handleVideoError}
                onLoadStart={() => console.log('Video loading started')}
                onCanPlay={() => console.log('Video can play')}
              >
                <source src="/img/couple/video.mov" type="video/quicktime" />
                <source src="/img/couple/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <button
              onClick={() => setShowVideo(false)}
              className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-colors font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Keyboard Navigation */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Tiny5&display=swap');
      `}</style>
    </div>
  );
}
