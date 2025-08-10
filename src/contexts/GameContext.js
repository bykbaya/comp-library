import React, { createContext, useContext, useReducer, useCallback, useRef } from 'react';

// Initial state
const initialState = {
  handLandmarks: null,
  isHandDetected: false,
  selectedLetters: [],
  assembledWord: '',
  isValidating: false,
  score: 0,
  timeLeft: 60,
  gameActive: true,
  currentTarget: null,
  letterPositions: {},
  assemblyZone: { x: 0, y: -2, z: 0 },
  hoveredLetter: null,
  hoverStartTime: null,
  dwellProgress: 0,
};

// Action types
const ActionTypes = {
  UPDATE_HAND_LANDMARKS: 'UPDATE_HAND_LANDMARKS',
  SET_HAND_DETECTED: 'SET_HAND_DETECTED',
  SELECT_LETTER: 'SELECT_LETTER',
  DESELECT_LETTER: 'DESELECT_LETTER',
  ADD_TO_ASSEMBLY: 'ADD_TO_ASSEMBLY',
  CLEAR_ASSEMBLY: 'CLEAR_ASSEMBLY',
  REMOVE_LAST_FROM_ASSEMBLY: 'REMOVE_LAST_FROM_ASSEMBLY',
  UPDATE_SCORE: 'UPDATE_SCORE',
  UPDATE_TIME: 'UPDATE_TIME',
  SET_VALIDATING: 'SET_VALIDATING',
  SET_CURRENT_TARGET: 'SET_CURRENT_TARGET',
  UPDATE_LETTER_POSITION: 'UPDATE_LETTER_POSITION',
  RESET_GAME: 'RESET_GAME',
  SET_HOVERED_LETTER: 'SET_HOVERED_LETTER',
  SET_HOVER_START_TIME: 'SET_HOVER_START_TIME',
  SET_DWELL_PROGRESS: 'SET_DWELL_PROGRESS',
};

// Reducer
const gameReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.UPDATE_HAND_LANDMARKS:
      return {
        ...state,
        handLandmarks: action.payload,
      };

    case ActionTypes.SET_HAND_DETECTED:
      return {
        ...state,
        isHandDetected: action.payload,
      };

    case ActionTypes.SELECT_LETTER:
      return {
        ...state,
        selectedLetters: [...state.selectedLetters, action.payload],
      };

    case ActionTypes.DESELECT_LETTER:
      return {
        ...state,
        selectedLetters: state.selectedLetters.filter((letter) => letter.id !== action.payload),
      };

    case ActionTypes.ADD_TO_ASSEMBLY:
      return {
        ...state,
        assembledWord: state.assembledWord + action.payload.letter,
        selectedLetters: state.selectedLetters.filter((letter) => letter.id !== action.payload.id),
      };

    case ActionTypes.CLEAR_ASSEMBLY:
      return {
        ...state,
        assembledWord: '',
        selectedLetters: [],
      };

    case ActionTypes.REMOVE_LAST_FROM_ASSEMBLY:
      return {
        ...state,
        assembledWord: state.assembledWord.slice(0, -1),
      };

    case ActionTypes.UPDATE_SCORE:
      return {
        ...state,
        score: state.score + action.payload,
      };

    case ActionTypes.UPDATE_TIME:
      const newTime = Math.max(0, action.payload);
      return {
        ...state,
        timeLeft: newTime,
        gameActive: newTime > 0,
      };

    case ActionTypes.SET_VALIDATING:
      return {
        ...state,
        isValidating: action.payload,
      };

    case ActionTypes.SET_CURRENT_TARGET:
      return {
        ...state,
        currentTarget: action.payload,
      };

    case ActionTypes.UPDATE_LETTER_POSITION:
      return {
        ...state,
        letterPositions: {
          ...state.letterPositions,
          [action.payload.id]: action.payload.position,
        },
      };

    case ActionTypes.RESET_GAME:
      return {
        ...initialState,
        ...action.payload,
      };

    case ActionTypes.SET_HOVERED_LETTER:
      return {
        ...state,
        hoveredLetter: action.payload,
      };

    case ActionTypes.SET_HOVER_START_TIME:
      return {
        ...state,
        hoverStartTime: action.payload,
      };

    case ActionTypes.SET_DWELL_PROGRESS:
      return {
        ...state,
        dwellProgress: action.payload,
      };

    default:
      return state;
  }
};

// Context
const GameContext = createContext();

// Provider component
export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Action creators
  const updateHandLandmarks = useCallback((landmarks) => {
    dispatch({ type: ActionTypes.UPDATE_HAND_LANDMARKS, payload: landmarks });
  }, []);

  const setHandDetected = useCallback((detected) => {
    dispatch({ type: ActionTypes.SET_HAND_DETECTED, payload: detected });
  }, []);

  const selectLetter = useCallback((letter) => {
    dispatch({ type: ActionTypes.SELECT_LETTER, payload: letter });
  }, []);

  const deselectLetter = useCallback((letterId) => {
    dispatch({ type: ActionTypes.DESELECT_LETTER, payload: letterId });
  }, []);

  const addToAssembly = useCallback((letter) => {
    dispatch({ type: ActionTypes.ADD_TO_ASSEMBLY, payload: letter });
  }, []);

  const clearAssembly = useCallback(() => {
    dispatch({ type: ActionTypes.CLEAR_ASSEMBLY });
  }, []);

  const removeLastFromAssembly = useCallback(() => {
    dispatch({ type: ActionTypes.REMOVE_LAST_FROM_ASSEMBLY });
  }, []);

  const updateScore = useCallback((points) => {
    dispatch({ type: ActionTypes.UPDATE_SCORE, payload: points });
  }, []);

  const updateTime = useCallback((time) => {
    dispatch({ type: ActionTypes.UPDATE_TIME, payload: time });
  }, []);

  const setValidating = useCallback((validating) => {
    dispatch({ type: ActionTypes.SET_VALIDATING, payload: validating });
  }, []);

  const setCurrentTarget = useCallback((target) => {
    dispatch({ type: ActionTypes.SET_CURRENT_TARGET, payload: target });
  }, []);

  const updateLetterPosition = useCallback((id, position) => {
    dispatch({ type: ActionTypes.UPDATE_LETTER_POSITION, payload: { id, position } });
  }, []);

  const resetGame = useCallback((newState = {}) => {
    dispatch({ type: ActionTypes.RESET_GAME, payload: newState });
  }, []);

  const setHoveredLetter = useCallback((letter) => {
    dispatch({ type: ActionTypes.SET_HOVERED_LETTER, payload: letter });
  }, []);

  const setHoverStartTime = useCallback((time) => {
    dispatch({ type: ActionTypes.SET_HOVER_START_TIME, payload: time });
  }, []);

  const setDwellProgress = useCallback((progress) => {
    dispatch({ type: ActionTypes.SET_DWELL_PROGRESS, payload: progress });
  }, []);

  // Refs for smoothing
  const lastFingerRef = useRef(null);

  // Derived state with smoothing - focus only on index finger tip
  const getFingerTipPosition = useCallback(() => {
    if (!state.handLandmarks || !state.handLandmarks.length) return null;

    const fingerTip = state.handLandmarks[0].landmarks[8]; // Index finger tip
    if (!fingerTip) return null;

    // Convert from normalized MediaPipe coordinates to scene space
    const raw = {
      x: -(fingerTip.x - 0.5) * 10, // Negate x to fix mirror effect
      y: -(fingerTip.y - 0.5) * 10,
      z: fingerTip.z * 5,
    };

    // Exponential smoothing to reduce jitter
    const alpha = 0.4; // smoothing factor (0-1), higher = more responsive
    if (!lastFingerRef.current) {
      lastFingerRef.current = raw;
      return raw;
    }
    const smoothed = {
      x: lastFingerRef.current.x + alpha * (raw.x - lastFingerRef.current.x),
      y: lastFingerRef.current.y + alpha * (raw.y - lastFingerRef.current.y),
      z: lastFingerRef.current.z + alpha * (raw.z - lastFingerRef.current.z),
    };
    lastFingerRef.current = smoothed;
    return smoothed;
  }, [state.handLandmarks]);

  const value = {
    // State
    ...state,

    // Actions
    updateHandLandmarks,
    setHandDetected,
    selectLetter,
    deselectLetter,
    addToAssembly,
    clearAssembly,
    removeLastFromAssembly,
    updateScore,
    updateTime,
    setValidating,
    setCurrentTarget,
    updateLetterPosition,
    resetGame,
    setHoveredLetter,
    setHoverStartTime,
    setDwellProgress,

    // Derived
    getFingerTipPosition,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

// Hook to use the game context
export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export default GameContext;
