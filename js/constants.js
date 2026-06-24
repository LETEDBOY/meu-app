/**
 * CONSTANTS.JS - Constantes globais e configurações centralizadas
 * Versão: v45 - Profissional
 */

'use strict';

// ============================================================================
// INFORMAÇÕES DA APLICAÇÃO
// ============================================================================
const APP = {
  NAME: 'Ponto de Campo',
  VERSION: 'v45',
  AUTHOR: 'LETEDBOY',
  DESCRIPTION: 'Registro de ponto offline/online para trabalho em campo',
  REPOSITORY: 'https://github.com/LETEDBOY/meu-app'
};

// ============================================================================
// URLs E ENDPOINTS
// ============================================================================
const URLS = {
  GAS: 'https://script.google.com/macros/s/AKfycbxvbldUia5WXiHxr_gFm9YtvqoAPWkxrBsZJpm0fERZtHAxLGPJFdsGlyloq_LOhFRx/exec',
  DOCS: 'https://docs.google.com/spreadsheets',
  GITHUB: 'https://github.com/LETEDBOY/meu-app'
};

// ============================================================================
// FIREBASE CONFIGURATION
// ============================================================================
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDyybtVQD3yYxk6RaDtbS-QnYAtvt16GUA',
  authDomain: 'meu-app-clientes-13d2a.firebaseapp.com',
  projectId: 'meu-app-clientes-13d2a',
  storageBucket: 'meu-app-clientes-13d2a.firebasestorage.app',
  messagingSenderId: '284541134074',
  appId: '1:284541134074:web:20af57cef4c343e5615543',
  measurementId: 'G-ETJL58ZNJQ'
};

// ============================================================================
// TIMEOUTS
// ============================================================================
const TIMEOUTS = {
  API: 15000,           // 15s - Requisições de API
  SYNC: 4000,           // 4s - Sincronização
  RETRY_INTERVAL: 60000, // 60s - Retry automático
  TOAST_DEFAULT: 2400,  // 2.4s - Toast padrão
  TOAST_ERROR: 4000,    // 4s - Toast erro
  TOAST_SUCCESS: 3000   // 3s - Toast sucesso
};

// ============================================================================
// LIMITES DE DADOS
// ============================================================================
const LIMITS = {
  OBS_LENGTH: 500,
  NAME_LENGTH: 100,
  COMPANY_LENGTH: 100,
  ADICIONAL_MAX: 500,
  VALOR_HORA_MIN: 0,
  VALOR_HORA_MAX: 10000,
  MAX_CACHE_SIZE: 50 * 1024 * 1024, // 50MB
  MAX_STORAGE_ITEMS: 5000
};

// ============================================================================
// ADMIN UIDs
// ============================================================================
const ADMIN_UIDS = [
  'GqHxqaFp4OfD81UTUcXuY6LSyh63',
  'giXrKIietlYa9yClTn14dBcXJuC3'
];

// ============================================================================
// CALENDÁRIO
// ============================================================================
const CALENDAR = {
  DIAS: ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
  DABREV: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'],
  MESES: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  MESES_C: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  DIA_FECHAMENTO: 20 // Dia do mês para fechar período
};

// ============================================================================
// CAMPOS DE HORÁRIO
// ============================================================================
const CAMPOS = {
  PRINCIPAL: [
    { k: 'ent', l: 'Entrada', bg: '--c-badge-ent-bg', fg: '--c-badge-ent-fg' },
    { k: 'almS', l: 'Saída Almoço', bg: '--c-badge-almS-bg', fg: '--c-badge-almS-fg' },
    { k: 'almV', l: 'Volta Almoço', bg: '--c-badge-almV-bg', fg: '--c-badge-almV-fg' },
    { k: 'sai', l: 'Saída', bg: '--c-badge-sai-bg', fg: '--c-badge-sai-fg' }
  ],
  EXTRA: [
    { k: 'extE', l: 'Extra Entrada' },
    { k: 'extS', l: 'Extra Saída' }
  ]
};

// ============================================================================
// VALIDAÇÃO (RegExp)
// ============================================================================
const REGEX = {
  DATE: /^\d{2}\/\d{2}\/\d{4}$/,          // DD/MM/YYYY
  TIME: /^\d{1,2}:\d{2}$/,                // HH:MM
  ISO_DATE: /^\d{4}-\d{2}-\d{2}$/,        // YYYY-MM-DD
  ISO_TIME: /^\d{2}:\d{2}:\d{2}$/,       // HH:MM:SS
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,   // Email
  URL: /^https?:\/\/.+/,                 // URL
  PHONE: /^\d{10,11}$/,                   // Telefone
  CPF: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/    // CPF
};

// ============================================================================
// STORAGE KEYS
// ============================================================================
const STORAGE_KEYS = {
  CFG: 'pt_cfg',
  REG: 'pt_reg',
  FER: 'pt_fer',
  FILA: 'pt_fil',
  DEL: 'pt_del',
  SHEET_ID: 'saas_sheet_id',
  LAST_SYNC: 'last_sync',
  BACKUP: 'pt_backup'
};

// ============================================================================
// MENSAGENS
// ============================================================================
const MESSAGES = {
  ERROR: {
    NETWORK: 'Erro de conexão. Verifique sua internet.',
    TIMEOUT: 'Requisição expirou. Tente novamente.',
    VALIDATION: 'Dados inválidos. Verifique os campos.',
    PERMISSION: 'Você não tem permissão para esta ação.',
    NOT_FOUND: 'Registro não encontrado.',
    OFFLINE: 'Você está offline. As mudanças serão sincronizadas depois.',
    CONFIG_REQUIRED: 'Configure nome e valor hora primeiro!',
    STORAGE_FULL: 'Armazenamento cheio. Delete alguns registros.',
    INVALID_DATE: 'Data inválida. Use DD/MM/YYYY.',
    INVALID_TIME: 'Hora inválida. Use HH:MM.'
  },
  SUCCESS: {
    SAVED: 'Salvo com sucesso!',
    DELETED: 'Removido com sucesso!',
    SYNCED: 'Sincronizado!',
    UPDATED: 'Atualizado!',
    APPROVED: 'Aprovado!',
    EXPORTED: 'Exportado com sucesso!'
  },
  INFO: {
    SYNCING: 'Sincronizando...',
    LOADING: 'Carregando...',
    PROCESSING: 'Processando...',
    WAITING: 'Aguardando...'
  },
  WARNING: {
    NO_INTERNET: 'Sem conexão de internet',
    PENDING_APPROVAL: 'Sua conta está em análise',
    SUSPENDED: 'Sua assinatura foi suspensa',
    OUTDATED: 'Há uma nova versão disponível'
  }
};

// ============================================================================
// ESTADOS
// ============================================================================
const STATUS = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  SYNCING: 'syncing',
  PENDING: 'pending',
  APPROVED: 'ativo',
  SUSPENDED: 'suspenso',
  ACTIVE: 'ativo',
  INACTIVE: 'inativo'
};

// ============================================================================
// CORES (CSS Custom Properties)
// ============================================================================
const COLORS = {
  PRIMARY: '#1a3050',
  PRIMARY_DARK: '#0f1f35',
  SUCCESS: '#16a34a',
  ERROR: '#dc2626',
  WARNING: '#f59e0b',
  INFO: '#3b82f6',
  NEUTRAL_BG: '#f0f4f8',
  NEUTRAL_CARD: '#fff',
  NEUTRAL_BORDER: '#f1f5f9'
};

// ============================================================================
// FEATURE FLAGS
// ============================================================================
const FEATURES = {
  SERVICE_WORKER: 'serviceWorker' in navigator,
  INDEXED_DB: 'indexedDB' in window,
  LOCAL_STORAGE: (() => {
    try {
      const test = '__test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  })(),
  OFFLINE: 'onLine' in navigator,
  VIBRATION: 'vibrate' in navigator,
  NOTIFICATION: 'Notification' in window,
  SHARE: 'share' in navigator,
  CLIPBOARD: 'clipboard' in navigator
};

// ============================================================================
// AMBIENTE
// ============================================================================
const ENV = {
  DEBUG: localStorage.getItem('debug') === 'true' || false,
  DEV: window.location.hostname === 'localhost',
  PROD: window.location.protocol === 'https:',
  VERSION: APP.VERSION
};

// ============================================================================
// EXPORTAR
// ============================================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    APP, URLS, FIREBASE_CONFIG, TIMEOUTS, LIMITS, ADMIN_UIDS,
    CALENDAR, CAMPOS, REGEX, STORAGE_KEYS, MESSAGES, STATUS, COLORS, FEATURES, ENV
  };
}
