import { createContext, useContext, useReducer, useCallback } from 'react';

// ── Initial State ─────────────────────────────────────────
const initialState = {
  // Boot
  bootPhase: 'kernel',   // 'kernel' | 'bootloader' | 'os-loading' | 'done'
  bootComplete: false,

  // Windows
  windows: {},           // { id: { id, appId, title, x, y, w, h, minimized, maximized, zIndex } }
  windowOrder: [],       // array of ids in z-order
  activeWindow: null,

  // Desktop
  selectedIcon: null,
  selectedIcons: [],

  // UI
  startMenuOpen: false,
  contextMenu: null,     // { x, y, items }
  snapPreview: null,     // { x, y, w, h }

  // Settings
  theme: 'xp',        // 'xp' | 'retro' | 'light' | 'dark'
  sound: true,
  animations: true,
  assistantVisible: true,
  crtFilter: false,

  // Assistant
  assistantMessage: null,
  assistantTourStep: -1, // -1 = no tour

  // Notifications
  notifications: [],

  // Shutdown
  shuttingDown: false,
};

// ── Reducer ───────────────────────────────────────────────
function osReducer(state, action) {
  switch (action.type) {

    // Boot
    case 'SET_BOOT_PHASE':
      return { ...state, bootPhase: action.phase };
    case 'BOOT_COMPLETE':
      return { ...state, bootComplete: true, bootPhase: 'done' };

    // Windows
    case 'OPEN_WINDOW': {
      const { id, appId, title, x, y, w, h, params } = action;
      const zIndex = (state.windowOrder.length + 1) * 10 + 100;
      return {
        ...state,
        windows: {
          ...state.windows,
          [id]: { id, appId, title, x, y, w, h, minimized: false, maximized: false, zIndex, params },
        },
        windowOrder: [...state.windowOrder.filter(wid => wid !== id), id],
        activeWindow: id,
        startMenuOpen: false,
      };
    }
    case 'UPDATE_WINDOW_PARAMS':
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], params: action.params },
        },
      };
    case 'CLOSE_WINDOW': {
      const { [action.id]: _removed, ...rest } = state.windows;
      const newOrder = state.windowOrder.filter(id => id !== action.id);
      return {
        ...state,
        windows: rest,
        windowOrder: newOrder,
        activeWindow: newOrder[newOrder.length - 1] ?? null,
      };
    }
    case 'MINIMIZE_WINDOW':
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...state.windows[action.id], minimized: true } },
        activeWindow: state.windowOrder.filter(id => id !== action.id && !state.windows[id]?.minimized).at(-1) ?? null,
      };
    case 'RESTORE_WINDOW': {
      const newOrder = [...state.windowOrder.filter(id => id !== action.id), action.id];
      const zIndex = newOrder.length * 10 + 100;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...state.windows[action.id], minimized: false, zIndex } },
        windowOrder: newOrder,
        activeWindow: action.id,
      };
    }
    case 'MAXIMIZE_WINDOW':
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...state.windows[action.id], maximized: !state.windows[action.id].maximized } },
      };
    case 'FOCUS_WINDOW': {
      if (state.activeWindow === action.id && !state.windows[action.id]?.minimized) return state;
      const newOrder = [...state.windowOrder.filter(id => id !== action.id), action.id];
      const updatedWindows = { ...state.windows };
      newOrder.forEach((id, idx) => {
        if (updatedWindows[id]) {
          updatedWindows[id] = { ...updatedWindows[id], zIndex: (idx + 1) * 10 + 100 };
        }
      });
      return { ...state, windows: updatedWindows, windowOrder: newOrder, activeWindow: action.id };
    }
    case 'MOVE_WINDOW':
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...state.windows[action.id], x: action.x, y: action.y } },
      };
    case 'RESIZE_WINDOW':
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...state.windows[action.id], w: action.w, h: action.h } },
      };

    // Desktop
    case 'SELECT_ICON':
      return { ...state, selectedIcon: action.id, selectedIcons: [action.id] };
    case 'SELECT_MULTIPLE_ICONS':
      return { ...state, selectedIcons: action.ids, selectedIcon: action.ids[0] || null };
    case 'DESELECT_ICON':
      return { ...state, selectedIcon: null, selectedIcons: [] };

    // UI
    case 'TOGGLE_START_MENU':
      return { ...state, startMenuOpen: !state.startMenuOpen, contextMenu: null };
    case 'CLOSE_START_MENU':
      return { ...state, startMenuOpen: false };
    case 'SET_CONTEXT_MENU':
      return { ...state, contextMenu: action.menu };
    case 'CLOSE_CONTEXT_MENU':
      return { ...state, contextMenu: null };
    case 'SET_SNAP_PREVIEW':
      return { ...state, snapPreview: action.preview };
    case 'CLEAR_SNAP_PREVIEW':
      return { ...state, snapPreview: null };

    // Settings
    case 'SET_THEME':
      return { ...state, theme: action.theme };
    case 'TOGGLE_SOUND':
      return { ...state, sound: !state.sound };
    case 'TOGGLE_ANIMATIONS':
      return { ...state, animations: !state.animations };
    case 'TOGGLE_ASSISTANT':
      return { ...state, assistantVisible: !state.assistantVisible };
    case 'TOGGLE_CRT':
      return { ...state, crtFilter: !state.crtFilter };

    // Assistant
    case 'SET_ASSISTANT_MSG':
      return { ...state, assistantMessage: action.message };
    case 'CLEAR_ASSISTANT_MSG':
      return { ...state, assistantMessage: null };
    case 'SET_TOUR_STEP':
      return { ...state, assistantTourStep: action.step };

    // Notifications
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, { id: Date.now(), ...action.notification }] };
    case 'REMOVE_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.id) };

    // Shutdown
    case 'SHUTDOWN':
      return { ...state, shuttingDown: true, startMenuOpen: false };
    case 'RESTART':
      return { ...initialState, shuttingDown: false };

    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────
const OSContext = createContext(null);

export function OSProvider({ children }) {
  const [state, dispatch] = useReducer(osReducer, {
    ...initialState,
    theme: localStorage.getItem('rjos-theme') || 'xp',
    sound: localStorage.getItem('rjos-sound') !== 'false',
    animations: localStorage.getItem('rjos-animations') !== 'false',
    assistantVisible: localStorage.getItem('rjos-assistant') !== 'false',
    crtFilter: localStorage.getItem('rjos-crt') === 'true',
  });

  // Persist settings
  const setTheme = useCallback((theme) => {
    localStorage.setItem('rjos-theme', theme);
    dispatch({ type: 'SET_THEME', theme });
  }, []);

  const toggleSound = useCallback(() => {
    localStorage.setItem('rjos-sound', String(!state.sound));
    dispatch({ type: 'TOGGLE_SOUND' });
  }, [state.sound]);

  const toggleAnimations = useCallback(() => {
    localStorage.setItem('rjos-animations', String(!state.animations));
    dispatch({ type: 'TOGGLE_ANIMATIONS' });
  }, [state.animations]);

  const toggleAssistant = useCallback(() => {
    localStorage.setItem('rjos-assistant', String(!state.assistantVisible));
    dispatch({ type: 'TOGGLE_ASSISTANT' });
  }, [state.assistantVisible]);

  const toggleCrt = useCallback(() => {
    localStorage.setItem('rjos-crt', String(!state.crtFilter));
    dispatch({ type: 'TOGGLE_CRT' });
  }, [state.crtFilter]);

  return (
    <OSContext.Provider value={{ state, dispatch, setTheme, toggleSound, toggleAnimations, toggleAssistant, toggleCrt }}>
      {children}
    </OSContext.Provider>
  );
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error('useOS must be used within OSProvider');
  return ctx;
}
