'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [showLetter, setShowLetter] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentImage, setCurrentImage] = useState('/img/mail1.png');
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [yesClicked, setYesClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let count = 0;
    const hearts: HTMLElement[] = [];

    function createHeart() {
      if (!canvas) return;
      
      count++;
      const x = Math.floor(Math.random() * (canvas.offsetWidth - 100)) + 50;
      const y = Math.floor(Math.random() * (canvas.offsetHeight - 100)) + 50;
      
      const heart = document.createElement('div');
      heart.id = `h${count}`;
      heart.className = 'absolute';
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.innerHTML = `
        <svg width="60" height="60" viewBox="0 0 120 120">
          <g>
            <path class="o_heart" d="M102.7,12.4L102.7,12.4C90.5,0.2,71.3-1,57.7,8.8c-13.6-9.9-32.9-8.7-45.2,3.5l0,0
                               c-13.6,13.6-13.6,35.8,0,49.3L48.8,98c1.8,1.8,4,2.9,6.3,3.3c3.9,0.9,8.2-0.1,11.2-3.2l36.3-36.3C116.2,48.2,116.2,26,102.7,12.4
                               z" fill="#FFB3C3"/>
            <path class="i_heart" d="M74.7,34L74.7,34c-4.6-4.6-11.9-5.1-17.1-1.4c-5.2-3.8-12.5-3.3-17.1,1.3c-5.1,5.1-5.1,13.6,0,18.7
                               l13.8,13.8c0.7,0.7,1.5,1.1,2.4,1.3c1.5,0.3,3.1-0.1,4.2-1.2l13.8-13.8C79.9,47.6,79.9,39.2,74.7,34z" fill="#FCE3E9"/>
          </g>
        </svg>
      `;
      
      canvas.appendChild(heart);
      hearts.push(heart);

      // Animate heart
      heart.style.transform = 'scale(0)';
      heart.style.transition = 'transform 0.7s ease-out';
      
      setTimeout(() => {
        heart.style.transform = 'scale(1)';
      }, 10);

      setTimeout(() => {
        heart.style.opacity = '0';
        heart.style.transition = 'opacity 0.3s ease-out';
      }, 1000);

      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
        }
        const index = hearts.indexOf(heart);
        if (index > -1) {
          hearts.splice(index, 1);
        }
      }, 1300);
    }

    function scheduleNextHeart() {
      const delay = Math.ceil((Math.floor(Math.random() * 600) + 100) / 10) * 10;
      setTimeout(() => {
        createHeart();
        scheduleNextHeart();
      }, delay);
    }

    scheduleNextHeart();

    return () => {
      hearts.forEach(heart => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
        }
      });
    };
  }, []);

  const handleMailClick = () => {
    setCurrentImage('/img/mail2.png');
    setTimeout(() => setIsAnimating(true), 400);
    setTimeout(() => setShowLetter(true), 800);
  };

  const closeLetter = () => {
    setShowLetter(false);
    setTimeout(() => {
      setIsAnimating(false);
      setCurrentImage('/img/mail1.png');
    }, 300);
  };

  const handleNoClick = () => {
    const maxX = window.innerWidth - 300;
    const maxY = window.innerHeight - 300;
    const randomX = Math.floor(Math.random() * maxX) - maxX / 2;
    const randomY = Math.floor(Math.random() * maxY) - maxY / 2;
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setYesClicked(true);
    setIsLoading(true);
    setTimeout(() => {
      window.location.href = '/valentine';
    }, 3000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div 
        ref={canvasRef}
        className="absolute inset-0 bg-[#ff93a6]"
        style={{ width: '100%', height: '100%' }}
      />
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="relative cursor-pointer" onClick={handleMailClick}>
          <Image
            src={currentImage}
            alt="Mail"
            width={currentImage === '/img/mail2.png' ? 500 : 400}
            height={currentImage === '/img/mail2.png' ? 375 : 300}
            className="max-w-full h-auto transition-all duration-500 transform hover:scale-105"
            priority
          />
          {/* Hidden Valentine text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none">
            <div className="text-[3.5em] font-bold tracking-[3px] text-[#FFB3C3] bg-white px-5 py-2.5 rounded-lg border-3 border-[#FCE3E9] shadow-lg whitespace-nowrap"
                 style={{ 
                   fontFamily: 'Dosis, sans-serif',
                   fontWeight: '800',
                   boxShadow: '0 5px 6px rgba(0, 0, 0, 0.1)'
                 }}>
              Be My Valentine?
            </div>
          </div>
        </div>
      </div>

      {/* Letter Popup */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${isAnimating ? 'bg-black/30 opacity-100' : 'bg-black/0 opacity-0 pointer-events-none'}`}>
        <div className={`bg-white border-4 border-pink-200 shadow-lg max-w-2xl mx-4 transform transition-all duration-300 ${showLetter ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`} onClick={(e) => e.stopPropagation()} style={{ imageRendering: 'pixelated', fontFamily: 'Tiny5, monospace' }}>
          {/* Title Bar */}
          <div className="bg-pink-200 px-4 py-2 flex items-center justify-between border-b-2 border-pink-300">
            <div className="flex items-center">
              <span className="text-pink-700 mr-2" style={{ fontSize: '12px' }}>✉️</span>
              <span className="text-pink-700 font-bold" style={{ fontSize: '11px', letterSpacing: '1px' }}>A MESSAGE FOR YOU!</span>
            </div>
            <div className="flex space-x-1">
              <button className="w-4 h-4 flex items-center justify-center text-pink-700 font-bold" style={{ fontSize: '20px', lineHeight: '10px' }}>X</button>
            </div>
          </div>
          {/* Content */}
          <div className="p-12 text-center">
            <div className="mb-8" style={{ imageRendering: 'pixelated' }}>
              <img 
                src={yesClicked ? 
                  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeDViNmN5MmxhN29oYWdtbzRndHY0YzZwb3AxdHY1ZG0xZGhoaHpiaiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/e9OBk1HeSZlLH1FQtN/giphy.gif" :
                  "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmY3MnplbG1yNTNsbHVveGNuN2NjNmJ3MGhscHdjeHRxeDhudXpkNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/uKvAWApE3vWL1MAASf/giphy.gif"
                } 
                alt="Valentine" 
                className="w-48 h-48 mx-auto"
              />
            </div>
            <div className="text-3xl font-bold text-pink-500 mb-10" style={{ letterSpacing: '2px', textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
              {yesClicked ? "I LOVE YOU!" : "BE MY VALENTINE?"}
            </div>
            
            {isLoading && (
              <div className="mb-8">
                <div className="flex justify-center space-x-2">
                  <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-3 h-3 bg-pink-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <p className="text-pink-500 mt-4 font-semibold">Preparing something special...</p>
              </div>
            )}
            
            {!yesClicked && (
              <div className="flex justify-center space-x-6">
                <button 
                  onClick={handleYesClick}
                  className="bg-pink-300 text-pink-700 font-bold py-4 px-10 border-2 border-pink-400 shadow hover:bg-pink-400 transition-colors text-xl"
                  style={{ fontSize: '16px', letterSpacing: '1px', boxShadow: '2px 2px 0px rgba(0,0,0,0.15)' }}
                >
                  YES
                </button>
                <button 
                  onClick={handleNoClick}
                  className="bg-purple-200 text-purple-700 font-bold py-4 px-10 border-2 border-purple-300 shadow hover:bg-purple-300 transition-colors text-xl relative"
                  style={{ 
                    fontSize: '16px', 
                    letterSpacing: '1px', 
                    boxShadow: '2px 2px 0px rgba(0,0,0,0.15)',
                    transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                    transition: 'transform 0.3s ease-out'
                  }}
                >
                  NO
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Prompt:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Tiny5&display=swap');
      `}</style>
    </div>
  );
}
