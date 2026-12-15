export const THEME_STORAGE_KEY = 'theme'
export const THEME_COLOR_LIGHT = '#ffffff'
export const THEME_COLOR_DARK = '#09090b'

// Inline pre-paint script: applies the saved (or system) theme before first paint, and keeps the phone status bar colour in step.
export const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var m=matchMedia('(prefers-color-scheme: dark)');function a(x){document.documentElement.classList.toggle('dark',x);document.documentElement.style.colorScheme=x?'dark':'light';document.querySelectorAll('meta[name="theme-color"]').forEach(function(t){t.content=x?'${THEME_COLOR_DARK}':'${THEME_COLOR_LIGHT}'})}a(s?s==='dark':m.matches);if(!s)m.addEventListener('change',function(e){if(!localStorage.getItem('${THEME_STORAGE_KEY}'))a(e.matches)})}catch(e){}})()`
