import React, { useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { VideoShowcase } from '../components/home/VideoShowcase';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { TrustBadges } from '../components/home/TrustBadges';
import { VideoModal } from '../components/modals/VideoModal';

export const HomePage: React.FC = () => {
  const [videoModalData, setVideoModalData] = useState<{ isOpen: boolean; videoSrc: string; title: string }>({
    isOpen: false,
    videoSrc: '',
    title: ''
  });

  const handleOpenVideo = (videoSrc: string, title: string) => {
    setVideoModalData({
      isOpen: true,
      videoSrc,
      title
    });
  };

  const handleCloseVideo = () => {
    setVideoModalData({
      isOpen: false,
      videoSrc: '',
      title: ''
    });
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section (Split 50/50) */}
      <HeroSection />

      {/* 2. Featured Products */}
      <FeaturedProducts />

      {/* 3. Video Showcase */}
      <VideoShowcase onOpenVideoModal={handleOpenVideo} />

      {/* 4. Brand Philosophy & Story */}
      <PhilosophySection />

      {/* 5. Trust Badges */}
      <TrustBadges />

      {/* Video Lightbox Modal */}
      <VideoModal
        isOpen={videoModalData.isOpen}
        videoSrc={videoModalData.videoSrc}
        title={videoModalData.title}
        onClose={handleCloseVideo}
      />
    </div>
  );
};
