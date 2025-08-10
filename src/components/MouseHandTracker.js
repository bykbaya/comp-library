import { useEffect, useRef } from 'react';
import { useGame } from '../contexts/GameContext';

const MouseHandTracker = () => {
  const { updateHandLandmarks, setHandDetected, setPinching } = useGame();
  const isMouseDown = useRef(false);

  useEffect(() => {
    setHandDetected(true);

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;

      // Normalize mouse coordinates to be similar to MediaPipe's output (0 to 1)
      const normalizedX = clientX / innerWidth;
      const normalizedY = clientY / innerHeight;

      // Simulate a simple hand with the index finger tip at the mouse position
      const landmarks = Array(21).fill(null).map(() => ({
        x: normalizedX,
        y: normalizedY,
        z: 0,
      }));
      
      // Set the index finger tip (landmark 8) to the exact mouse position
      landmarks[8] = { x: normalizedX, y: normalizedY, z: 0 };
      // Simulate thumb tip (landmark 4) for pinching
      landmarks[4] = { x: normalizedX - (isMouseDown.current ? 0.01 : 0.1), y: normalizedY, z: 0 };

      updateHandLandmarks([{ landmarks }]);
    };

    const handleMouseDown = () => {
      isMouseDown.current = true;
      setPinching(true);
    };

    const handleMouseUp = () => {
      isMouseDown.current = false;
      setPinching(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      setHandDetected(false);
    };
  }, [updateHandLandmarks, setHandDetected, setPinching]);

  return null; // This component is for logic only, it doesn't render anything
};

export default MouseHandTracker;
