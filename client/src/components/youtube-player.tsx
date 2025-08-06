import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, AlertCircle, Loader } from "lucide-react";

interface YouTubePlayerProps {
  videoId: string;
  title: string;
  autoplay?: boolean;
  showControls?: boolean;
  className?: string;
}

export default function YouTubePlayer({
  videoId,
  title,
  autoplay = false,
  showControls = true,
  className = ""
}: YouTubePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Reset states when video changes
    setIsPlaying(false);
    setHasError(false);
    setIsLoading(true);
  }, [videoId]);

  const handlePlay = () => {
    if (!videoId || hasError) return;
    setIsPlaying(true);
    setIsLoading(false);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  if (!videoId) {
    return (
      <div className={`aspect-video bg-gray-900 border-4 border-black flex items-center justify-center ${className}`}>
        <div className="text-center text-white">
          <AlertCircle size={48} className="mx-auto mb-4 text-red-500" />
          <p className="font-mono text-sm">No video ID provided</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className={`aspect-video bg-gray-900 border-4 border-black flex items-center justify-center ${className}`}>
        <div className="text-center text-white">
          <AlertCircle size={48} className="mx-auto mb-4 text-red-500" />
          <p className="font-mono text-sm mb-2">Failed to load video</p>
          <p className="font-mono text-xs text-gray-400">Video ID: {videoId}</p>
          <motion.button
            onClick={() => {
              setHasError(false);
              setIsLoading(true);
            }}
            className="mt-4 bg-red-500 text-white px-4 py-2 border-2 border-black font-bold hover:bg-white hover:text-black transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            RETRY
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className={`video-container relative ${className}`}>
      {!isPlaying ? (
        <motion.div
          className="aspect-video bg-gray-900 border-4 border-black relative cursor-pointer overflow-hidden"
          onClick={handlePlay}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Video Thumbnail */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://img.youtube.com/vi/${videoId}/maxresdefault.jpg)`,
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          </div>
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="bg-red-600 text-white p-6 rounded-full border-4 border-white shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 20px rgba(255, 0, 0, 0.3)",
                  "0 0 30px rgba(255, 0, 0, 0.5)",
                  "0 0 20px rgba(255, 0, 0, 0.3)"
                ]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Play size={48} fill="white" />
            </motion.div>
          </div>

          {/* Video Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-4">
            <h3 className="font-bold text-lg mb-1 truncate">{title}</h3>
            <p className="font-mono text-sm opacity-75">Click to play video</p>
          </div>

          {isLoading && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <Loader className="animate-spin text-white" size={32} />
            </div>
          )}
        </motion.div>
      ) : (
        <div className="aspect-video border-4 border-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&showinfo=0&controls=${showControls ? 1 : 0}&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            style={{ border: 'none' }}
          />
        </div>
      )}
    </div>
  );
}
