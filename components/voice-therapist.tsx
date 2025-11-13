"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Phone, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface VoiceTherapistPageProps {
  onClose?: () => void;
}

export default function VoiceTherapistPage({ onClose }: VoiceTherapistPageProps) {
  const [isListening, setIsListening] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [audioLevel, setAudioLevel] = useState(0);

  // Simulate audio level animation
  useEffect(() => {
    if (!isListening) return;

    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100);
    }, 100);

    return () => clearInterval(interval);
  }, [isListening]);

  const handleMicToggle = () => {
    setIsListening(!isListening);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 500);
  };

  if (!isConnected) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center"
      >
        <div className="text-center space-y-4">
          <p className="text-white text-lg">Session ended</p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="w-full max-w-2xl"
      >
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex items-center justify-between">
            <h1 className="text-white text-2xl font-bold">AI Voice Therapist</h1>
            <Button
              onClick={handleDisconnect}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              ✕
            </Button>
          </div>

          {/* Video/Avatar Section */}
          <div className="relative h-96 bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
            </div>

            {/* Avatar or Video Placeholder */}
            <motion.div
              animate={{
                scale: isListening ? [1, 1.05, 1] : 1,
              }}
              transition={{
                duration: 2,
                repeat: isListening ? Infinity : 0,
              }}
              className="relative z-10 flex flex-col items-center justify-center space-y-4"
            >
              {/* Avatar Circle */}
              <motion.div
                animate={{
                  boxShadow: isListening
                    ? [
                        "0 0 20px rgba(59, 130, 246, 0.5)",
                        "0 0 40px rgba(59, 130, 246, 0.8)",
                        "0 0 20px rgba(59, 130, 246, 0.5)",
                      ]
                    : "0 0 20px rgba(59, 130, 246, 0.3)",
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center border-4 border-white/20"
              >
                <div className="w-44 h-44 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  <Volume2 className="w-20 h-20 text-blue-400" />
                </div>
              </motion.div>

              {/* Status Text */}
              <div className="text-center space-y-2">
                <p className="text-white text-lg font-semibold">Solvia</p>
                <p className="text-gray-300 text-sm">
                  {isListening ? "Listening..." : "Ready to talk"}
                </p>
              </div>

              {/* Audio Wave Animation */}
              {isListening && (
                <div className="flex items-center justify-center gap-1 h-12">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        height: ["20px", "50px", "20px"],
                      }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.1,
                        repeat: Infinity,
                      }}
                      className="w-1 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full"
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Controls Section */}
          <div className="p-8 space-y-6">
            {/* Microphone Status */}
            <div className="flex items-center justify-center space-x-4">
              <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full" />
              <div className="text-center">
                <p className="text-gray-300 text-sm">
                  {isListening ? "Microphone Active" : "Microphone Off"}
                </p>
              </div>
              <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full" />
            </div>

            {/* Audio Level Bar */}
            <div className="space-y-2">
              <p className="text-gray-400 text-xs">Audio Level</p>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  animate={{
                    width: isListening ? `${audioLevel}%` : "0%",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                />
              </div>
            </div>

            {/* Main Controls */}
            <div className="flex items-center justify-center gap-6">
              {/* Mic Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleMicToggle}
                className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300",
                  "font-bold text-lg",
                  isListening
                    ? "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/50"
                    : "bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                )}
              >
                {isListening ? (
                  <MicOff className="w-8 h-8" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </motion.button>

              {/* Disconnect Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDisconnect}
                className="px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full font-semibold transition-all duration-300 flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Disconnect
              </motion.button>
            </div>

            {/* Tip Text */}
            <p className="text-center text-gray-400 text-sm">
              Click the microphone to start/stop speaking
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}