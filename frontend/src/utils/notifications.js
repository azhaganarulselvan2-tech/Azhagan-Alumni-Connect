// src/utils/notifications.js
import toast from 'react-hot-toast';

// Audio context for generating notification sounds
let audioContext = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

// Resume audio context (required after user interaction)
const resumeAudioContext = async () => {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  return ctx;
};

// Get settings from localStorage
const getSettings = () => {
  try {
    const saved = localStorage.getItem('appSettings');
    return saved ? JSON.parse(saved) : { soundEffects: true, notificationVolume: 0.5 };
  } catch {
    return { soundEffects: true, notificationVolume: 0.5 };
  }
};

// Generate notification sounds using Web Audio API
const playSound = async (type = 'success') => {
  const settings = getSettings();
  if (!settings.soundEffects) return;

  try {
    const ctx = await resumeAudioContext();
    const volume = settings.notificationVolume || 0.5;
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    
    switch (type) {
      case 'success':
        // Pleasant two-tone chime (C5 → E5)
        oscillator.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        gainNode.gain.linearRampToValueAtTime(volume * 0.3, ctx.currentTime + 0.02);
        gainNode.gain.linearRampToValueAtTime(volume * 0.2, ctx.currentTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(volume * 0.3, ctx.currentTime + 0.12);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        oscillator.type = 'sine';
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.3);
        break;
        
      case 'error':
        // Low warning tone (G3 → E3)
        oscillator.frequency.setValueAtTime(196, ctx.currentTime); // G3
        oscillator.frequency.setValueAtTime(164.81, ctx.currentTime + 0.15); // E3
        gainNode.gain.linearRampToValueAtTime(volume * 0.4, ctx.currentTime + 0.02);
        gainNode.gain.linearRampToValueAtTime(volume * 0.3, ctx.currentTime + 0.15);
        gainNode.gain.linearRampToValueAtTime(volume * 0.4, ctx.currentTime + 0.17);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
        oscillator.type = 'triangle';
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.4);
        break;
        
      case 'info':
        // Single soft ping (A4)
        oscillator.frequency.setValueAtTime(440, ctx.currentTime); // A4
        gainNode.gain.linearRampToValueAtTime(volume * 0.25, ctx.currentTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        oscillator.type = 'sine';
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.3);
        break;
        
      case 'message':
        // Chat message bubble sound (D5 → F5 → A5)
        oscillator.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        oscillator.frequency.setValueAtTime(698.46, ctx.currentTime + 0.05); // F5
        oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
        gainNode.gain.linearRampToValueAtTime(volume * 0.2, ctx.currentTime + 0.02);
        gainNode.gain.linearRampToValueAtTime(volume * 0.15, ctx.currentTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
        oscillator.type = 'sine';
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.2);
        break;
        
      case 'warning':
        // Alert tone (B4 repeated)
        oscillator.frequency.setValueAtTime(493.88, ctx.currentTime); // B4
        gainNode.gain.linearRampToValueAtTime(volume * 0.3, ctx.currentTime + 0.02);
        gainNode.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(volume * 0.3, ctx.currentTime + 0.15);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25);
        oscillator.type = 'square';
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.25);
        break;
        
      default:
        // Default soft click
        oscillator.frequency.setValueAtTime(800, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume * 0.2, ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        oscillator.type = 'sine';
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.1);
    }
  } catch (error) {
    console.warn('Could not play notification sound:', error);
  }
};

// Custom toast styles
const toastStyles = {
  style: {
    borderRadius: '12px',
    padding: '16px',
    fontSize: '14px',
    fontWeight: '500',
    maxWidth: '400px',
  },
};

// Toast configuration
const toastConfig = {
  duration: 4000,
  position: 'top-right',
};

// Success notification
export const showSuccess = (message, options = {}) => {
  playSound('success');
  return toast.success(message, {
    ...toastConfig,
    ...toastStyles,
    icon: '✓',
    style: {
      ...toastStyles.style,
      background: 'oklch(var(--b1))',
      color: 'oklch(var(--bc))',
      border: '1px solid oklch(var(--su) / 0.3)',
    },
    iconTheme: {
      primary: 'oklch(var(--su))',
      secondary: 'oklch(var(--b1))',
    },
    ...options,
  });
};

// Error notification
export const showError = (message, options = {}) => {
  playSound('error');
  return toast.error(message, {
    ...toastConfig,
    duration: 5000,
    ...toastStyles,
    style: {
      ...toastStyles.style,
      background: 'oklch(var(--b1))',
      color: 'oklch(var(--bc))',
      border: '1px solid oklch(var(--er) / 0.3)',
    },
    iconTheme: {
      primary: 'oklch(var(--er))',
      secondary: 'oklch(var(--b1))',
    },
    ...options,
  });
};

// Info notification
export const showInfo = (message, options = {}) => {
  playSound('info');
  return toast(message, {
    ...toastConfig,
    ...toastStyles,
    icon: 'ℹ️',
    style: {
      ...toastStyles.style,
      background: 'oklch(var(--b1))',
      color: 'oklch(var(--bc))',
      border: '1px solid oklch(var(--in) / 0.3)',
    },
    ...options,
  });
};

// Warning notification
export const showWarning = (message, options = {}) => {
  playSound('warning');
  return toast(message, {
    ...toastConfig,
    ...toastStyles,
    icon: '⚠️',
    style: {
      ...toastStyles.style,
      background: 'oklch(var(--b1))',
      color: 'oklch(var(--bc))',
      border: '1px solid oklch(var(--wa) / 0.3)',
    },
    ...options,
  });
};

// Message notification (for chat)
export const showMessage = (message, options = {}) => {
  playSound('message');
  return toast(message, {
    ...toastConfig,
    duration: 3000,
    ...toastStyles,
    icon: '💬',
    style: {
      ...toastStyles.style,
      background: 'oklch(var(--b1))',
      color: 'oklch(var(--bc))',
      border: '1px solid oklch(var(--p) / 0.3)',
    },
    ...options,
  });
};

// Loading notification with promise
export const showLoading = (message = 'Loading...') => {
  return toast.loading(message, {
    ...toastStyles,
    style: {
      ...toastStyles.style,
      background: 'oklch(var(--b1))',
      color: 'oklch(var(--bc))',
      border: '1px solid oklch(var(--bc) / 0.1)',
    },
  });
};

// Promise-based toast
export const showPromise = (promise, messages = {}) => {
  const settings = getSettings();
  
  return toast.promise(
    promise,
    {
      loading: messages.loading || 'Loading...',
      success: (data) => {
        if (settings.soundEffects) playSound('success');
        return messages.success || 'Success!';
      },
      error: (err) => {
        if (settings.soundEffects) playSound('error');
        return messages.error || err?.message || 'Something went wrong';
      },
    },
    {
      ...toastConfig,
      ...toastStyles,
      style: {
        ...toastStyles.style,
        background: 'oklch(var(--b1))',
        color: 'oklch(var(--bc))',
        border: '1px solid oklch(var(--bc) / 0.1)',
      },
    }
  );
};

// Custom notification with JSX
export const showCustom = (content, options = {}) => {
  playSound(options.soundType || 'info');
  return toast.custom(content, {
    ...toastConfig,
    ...options,
  });
};

// Dismiss specific toast
export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};

// Dismiss all toasts
export const dismissAllToasts = () => {
  toast.dismiss();
};

// Initialize audio context on user interaction (call this on first click/touch)
export const initAudio = async () => {
  try {
    await resumeAudioContext();
    return true;
  } catch (error) {
    console.warn('Could not initialize audio:', error);
    return false;
  }
};

// Test sound function for settings
export const testSound = async (type = 'success') => {
  await playSound(type);
};

// Request push notification permission
export const requestPushPermission = async () => {
  if (!('Notification' in window)) {
    showError('Push notifications are not supported in this browser');
    return false;
  }
  
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      showSuccess('Push notifications enabled!');
      return true;
    } else {
      showWarning('Push notifications permission denied');
      return false;
    }
  } catch (error) {
    showError('Failed to request notification permission');
    return false;
  }
};

// Send browser push notification
export const sendPushNotification = (title, options = {}) => {
  const settings = getSettings();
  
  if (!settings.pushNotifications) return;
  if (!('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;
  
  try {
    const notification = new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      vibrate: [200, 100, 200],
      ...options,
    });
    
    if (settings.soundEffects) {
      playSound('message');
    }
    
    notification.onclick = () => {
      window.focus();
      notification.close();
    };
    
    return notification;
  } catch (error) {
    console.warn('Could not send push notification:', error);
  }
};

// Check if push notifications are supported
export const isPushSupported = () => {
  return 'Notification' in window;
};

// Get current push permission status
export const getPushPermission = () => {
  if (!('Notification' in window)) return 'unsupported';
  return Notification.permission;
};

export default {
  success: showSuccess,
  error: showError,
  info: showInfo,
  warning: showWarning,
  message: showMessage,
  loading: showLoading,
  promise: showPromise,
  custom: showCustom,
  dismiss: dismissToast,
  dismissAll: dismissAllToasts,
  testSound,
  initAudio,
  requestPushPermission,
  sendPushNotification,
  isPushSupported,
  getPushPermission,
};
