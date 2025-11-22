import React, { useEffect, useRef, useState } from 'react';
import '@tensorflow/tfjs';
import * as handpose from '@tensorflow-models/handpose';
import { useGame } from '../contexts/GameContext';

const HandTracker = () => {
  const videoRef = useRef(null);
  const { updateHandLandmarks, setHandDetected } = useGame();
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    let model;
    let rafId;
    const setup = async () => {
      try {
        model = await handpose.load();
        const video = videoRef.current;
        if (navigator.mediaDevices?.getUserMedia && video) {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: 'user',
              width: { ideal: 640 },
              height: { ideal: 480 },
              frameRate: { ideal: 30, max: 60 },
            },
            audio: false,
          });
          video.srcObject = stream;
          // Ensure playback starts across browsers
          await new Promise((resolve) => {
            video.onloadedmetadata = () => resolve();
          });
          try { await video.play(); } catch (_) { }
          detect();
        } else {
          console.error('getUserMedia not supported in this browser');
        }
      } catch (err) {
        console.error('HandTracker setup error:', err);
        setHandDetected(false);
      }
    };
    const detect = async () => {
      try {
        const video = videoRef.current;
        if (model && video && video.readyState >= 2) {
          const predictions = await model.estimateHands(video, { flipHorizontal: true });
          if (predictions.length) {
            const landmarks = predictions[0].landmarks.map(([x, y, z]) => ({
              x: x / video.videoWidth,
              y: y / video.videoHeight,
              z,
            }));
            updateHandLandmarks([{ landmarks }]);
            setHandDetected(true);
          } else {
            updateHandLandmarks(null);
            setHandDetected(false);
          }
        }
      } catch (e) {
        // Keep the loop running even if one frame fails
        // console.debug('Hand detect frame error', e);
      } finally {
        rafId = requestAnimationFrame(detect);
      }
    };
    setup();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      const video = videoRef.current;
      if (video?.srcObject) {
        video.srcObject.getTracks().forEach((t) => t.stop());
        video.srcObject = null;
      }
    };
  }, [updateHandLandmarks, setHandDetected]);

  return (
    <div style={{ position: 'absolute', bottom: 100, right: 20, pointerEvents: 'auto', zIndex: 40 }}>
      {showPreview && (
        <video
          ref={videoRef}
          style={{ width: 160, height: 120, objectFit: 'cover', borderRadius: 12, boxShadow: '0 6px 18px rgba(0,0,0,0.25)' }}
          autoPlay
          playsInline
          muted
        />
      )}
      <button
        onClick={() => setShowPreview((v) => !v)}
        style={{ marginTop: 8, background: '#11182799', color: 'white', padding: '6px 10px', borderRadius: 8 }}
      >
        {showPreview ? 'Masquer caméra' : 'Afficher caméra'}
      </button>
    </div>
  );
};

export default HandTracker;
