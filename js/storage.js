/**
 * STORAGE.JS - Gerenciamento de dados locais
 * Versão: v45 - Profissional
 */

'use strict';

const Storage = {
  /**
   * Salvar configurações
   */
  saveCfg(cfg) {
    try {
      localStorage.setItem(STORAGE_KEYS.CFG, JSON.stringify(cfg));
      return true;
    } catch (e) {
      logError('Erro ao salvar configurações:', e);
      return false;
    }
  },

  /**
   * Carregar configurações
   */
  loadCfg() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CFG);
      if (!data) return null;
      const parsed = JSON.parse(data);
      return typeof parsed === 'object' ? parsed : null;
    } catch (e) {
      logError('Erro ao carregar configurações:', e);
      return null;
    }
  },

  /**
   * Salvar registros
   */
  saveReg(reg) {
    try {
      localStorage.setItem(STORAGE_KEYS.REG, JSON.stringify(reg));
      return true;
    } catch (e) {
      logError('Erro ao salvar registros:', e);
      return false;
    }
  },

  /**
   * Carregar registros
   */
  loadReg() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REG);
      if (!data) return {};
      const parsed = JSON.parse(data);
      return typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      logError('Erro ao carregar registros:', e);
      return {};
    }
  },

  /**
   * Salvar feriados
   */
  saveFeriados(fer) {
    try {
      localStorage.setItem(STORAGE_KEYS.FER, JSON.stringify(fer));
      return true;
    } catch (e) {
      logError('Erro ao salvar feriados:', e);
      return false;
    }
  },

  /**
   * Carregar feriados
   */
  loadFeriados() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FER);
      if (!data) return [];
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      logError('Erro ao carregar feriados:', e);
      return [];
    }
  },

  /**
   * Salvar fila de sincronização
   */
  saveFila(fila) {
    try {
      localStorage.setItem(STORAGE_KEYS.FILA, JSON.stringify(fila));
      return true;
    } catch (e) {
      logError('Erro ao salvar fila:', e);
      return false;
    }
  },

  /**
   * Carregar fila de sincronização
   */
  loadFila() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FILA);
      if (!data) return [];
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      logError('Erro ao carregar fila:', e);
      return [];
    }
  },

  /**
   * Salvar deletados pendentes
   */
  saveDel(del) {
    try {
      localStorage.setItem(STORAGE_KEYS.DEL, JSON.stringify(del));
      return true;
    } catch (e) {
      logError('Erro ao salvar deletados:', e);
      return false;
    }
  },

  /**
   * Carregar deletados pendentes
   */
  loadDel() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DEL);
      if (!data) return {};
      const parsed = JSON.parse(data);
      return typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      logError('Erro ao carregar deletados:', e);
      return {};
    }
  },

  /**
   * Salvar SheetID
   */
  saveSheetId(sheetId) {
    try {
      localStorage.setItem(STORAGE_KEYS.SHEET_ID, sheetId);
      return true;
    } catch (e) {
      logError('Erro ao salvar SheetID:', e);
      return false;
    }
  },

  /**
   * Carregar SheetID
   */
  loadSheetId() {
    return localStorage.getItem(STORAGE_KEYS.SHEET_ID);
  },

  /**
   * Limpar tudo
   */
  clearAll() {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      logError('Erro ao limpar storage:', e);
      return false;
    }
  },

  /**
   * Backup completo
   */
  backup() {
    try {
      const backup = {
        timestamp: Date.now(),
        version: APP.VERSION,
        data: {
          cfg: this.loadCfg(),
          reg: this.loadReg(),
          fer: this.loadFeriados(),
          fila: this.loadFila(),
          del: this.loadDel()
        }
      };
      localStorage.setItem(STORAGE_KEYS.BACKUP, JSON.stringify(backup));
      return backup;
    } catch (e) {
      logError('Erro ao fazer backup:', e);
      return null;
    }
  },

  /**
   * Restaurar backup
   */
  restore(backup) {
    try {
      if (!backup || !backup.data) return false;
      this.saveCfg(backup.data.cfg);
      this.saveReg(backup.data.reg);
      this.saveFeriados(backup.data.fer);
      this.saveFila(backup.data.fila);
      this.saveDel(backup.data.del);
      return true;
    } catch (e) {
      logError('Erro ao restaurar backup:', e);
      return false;
    }
  },

  /**
   * Exportar como JSON
   */
  exportJSON() {
    const backup = this.backup();
    const json = JSON.stringify(backup, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ponto-backup-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /**
   * Importar de JSON
   */
  importJSON(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const backup = JSON.parse(e.target.result);
          if (this.restore(backup)) {
            resolve(true);
          } else {
            reject(new Error('Falha ao restaurar'));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error('Erro ao ler arquivo'));
      reader.readAsText(file);
    });
  }
};
