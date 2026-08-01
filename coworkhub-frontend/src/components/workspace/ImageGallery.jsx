import React, { useState } from 'react';

export default function ImageGallery({ images = [] }) {
  const defaultImages = [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000',
    'https://images.unsplash.com/photo-1517502884422-41eaead0168?w=800',
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800',
    'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800'
  ];

  const galleryList = images.length > 0 ? images : defaultImages;
  const [activeImage, setActiveImage] = useState(galleryList[0]);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Large Display */}
      <div className="h-[400px] rounded-3xl overflow-hidden shadow-sm">
        <img
          src={activeImage}
          alt="Workspace gallery item"
          className="w-full h-full object-cover transition-all duration-300"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000'; }}
        />
      </div>

      {/* Thumbnails Grid */}
      <div className="grid grid-cols-4 gap-4">
        {galleryList.slice(0, 4).map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveImage(img)}
            className={`h-24 rounded-2xl overflow-hidden border-2 transition-all ${
              activeImage === img ? 'border-primary-600 scale-95 shadow-md' : 'border-transparent opacity-80 hover:opacity-100'
            }`}
          >
            <img
              src={img}
              alt={`Workspace gallery thumbnail ${idx + 1}`}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'; }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
