import React from 'react';
import { Play } from 'lucide-react';

interface VideoShowcaseProps {
  onOpenVideoModal: (videoSrc: string, title: string) => void;
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({ onOpenVideoModal }) => {
  const videoPoster = "https://static.wixstatic.com/media/6e2f03_6939eb5470b3494d806c2d6c83a0fbc5f002.jpg/v1/fill/w_1200,h_675,enc_auto/file.jpeg";

  return (
    <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fdfbf7] border-y border-[#dab1ad]/30">
      <div className="max-w-5xl mx-auto text-center">
        {/* Section Heading */}
        <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.1em] text-[#151414] mb-3">
          Khám Phá Miếng Dán Ngực La Bêtise
        </h2>
        <p className="font-script text-2xl sm:text-3xl text-[#c47677] mb-8 sm:mb-12">
          Video Giới Thiệu La Bêtise
        </p>

        {/* Video Player Container */}
        <div className="relative rounded-xs overflow-hidden shadow-2xl bg-black border border-[#dab1ad]/40 aspect-video group">
          {/* Poster Image */}
          <img
            src={videoPoster}
            alt="Video Giới Thiệu La Bêtise - Trình diễn miếng dán ngực tàng hình"
            className="w-full h-full object-cover filter brightness-[0.9] transition-transform duration-700 group-hover:scale-103"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />

          {/* Play Button Trigger */}
          <button
            onClick={() => onOpenVideoModal("https://video.wixstatic.com/video/6e2f03_a622a57896ee429d9197c3666d6a575a/1080p/mp4/file.mp4", "Video Giới Thiệu La Bêtise")}
            className="absolute inset-0 m-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/90 hover:bg-white text-[#c47677] flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover:scale-110 cursor-pointer"
            aria-label="Phát Video"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#c47677]/40 flex items-center justify-center pl-1">
              <Play size={32} className="fill-[#c47677] text-[#c47677]" />
            </div>
          </button>

          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span className="inline-block bg-black/60 backdrop-blur-xs text-white text-xs uppercase tracking-widest px-4 py-1.5 rounded-full font-medium">
              Xem Video Giới Thiệu
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
