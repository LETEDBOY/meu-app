/**
 * UTILS.JS - Funções utilitárias compartilhadas
 * Versão: v45 - Profissional
 */

'use strict';

// ============================================================================
// FORMATAÇÃO DE DATAS
// ============================================================================

function formatDate(date) {
  if (!(date instanceof Date)) date = new Date(date);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function dateToKey(date) {
  return formatDate(date);
}

function keyToDate(key) {
  if (!REGEX.DATE.test(key)) return null;
  const [day, month, year] = key.split('/').map(Number);
  if (year < 2020 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  return new Date(year, month - 1, day, 0, 0, 0);
}

function formatDateISO(date) {
  if (!(date instanceof Date)) date = new Date(date);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatTime(date) {
  if (!(date instanceof Date)) date = new Date(date);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function getCurrentTime() {
  return formatTime(new Date());
}

function getToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function daysDiff(date1, date2) {
  const diff = date1.getTime() - date2.getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// ============================================================================
// FORMATAÇÃO DE VALORES
// ============================================================================

function formatCurrency(value) {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}

function formatHours(hours) {
  if (!hours || hours <= 0) return '—';
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${h}h`;
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr || !REGEX.TIME.test(timeStr)) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

function minutesToHours(minutes) {
  return minutes / 60;
}

function hoursToMinutes(hours) {
  return hours * 60;
}

// ============================================================================
// SEGURANÇA
// ============================================================================

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function sanitizeInput(str, maxLength = 500) {
  if (!str) return '';
  str = String(str).trim();
  if (maxLength) str = str.substring(0, maxLength);
  return escapeHTML(str);
}

function validateEmail(email) {
  return REGEX.EMAIL.test(email);
}

function validateDate(dateStr) {
  if (!REGEX.DATE.test(dateStr)) return false;
  const [day, month, year] = dateStr.split('/').map(Number);
  if (year < 2020 || year > 2100) return false;
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  return true;
}

function validateTime(timeStr) {
  return REGEX.TIME.test(timeStr);
}

// ============================================================================
// UTILITÁRIOS GERAIS
// ============================================================================

function deepClone(obj) {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (e) {
    logError('deepClone failed:', e);
    return obj;
  }
}

function debounce(fn, delay = 300) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, delay = 300) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function isHoliday(dateStr, holidays = []) {
  return holidays.includes(dateStr);
}

// ============================================================================
// LOGGING
// ============================================================================

function log(...args) {
  if (ENV.DEBUG) {
    console.log('[PONTO]', ...args);
  }
}

function logError(...args) {
  console.error('[PONTO-ERROR]', ...args);
}

function logWarn(...args) {
  console.warn('[PONTO-WARN]', ...args);
}

function logInfo(...args) {
  console.info('[PONTO-INFO]', ...args);
}

// ============================================================================
// DETECÇÃO DE FEATURES
// ============================================================================

function hasFeature(feature) {
  return FEATURES[feature] === true;
}

function getBrowserInfo() {
  const ua = navigator.userAgent;
  return {
    isChrome: /Chrome/.test(ua),
    isFirefox: /Firefox/.test(ua),
    isSafari: /Safari/.test(ua),
    isEdge: /Edg/.test(ua),
    isMobile: /Mobile|Android|iPhone|iPad/.test(ua),
    isIOS: /iPhone|iPad|iPod/.test(ua),
    isAndroid: /Android/.test(ua)
  };
}

// ============================================================================
// ARMAZENAMENTO
// ============================================================================

function getStorageSize() {
  if (!navigator.storage?.estimate) return null;
  return navigator.storage.estimate();
}

function isStorageLow() {
  if (!navigator.storage?.estimate) return false;
  return navigator.storage.estimate().then(estimate => {
    return (estimate.usage / estimate.quota) > 0.9;
  });
}
