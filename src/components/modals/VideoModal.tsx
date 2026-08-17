import React from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  videoSrc: string;
  title: string;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  videoSrc,
  title,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 animate-fade-in flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-black rounded-xs overflow-hidden shadow-2xl border border-white/10 z-10">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-zinc-900 border-b border-white/10 text-white">
          <h3 className="font-cinzel text-sm sm:text-base font-semibold uppercase tracking-wider">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Video Player */}
        <div className="aspect-video w-full bg-black flex items-center justify-center">
          <video
            src={videoSrc}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};
