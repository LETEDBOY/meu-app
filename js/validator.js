/**
 * VALIDATOR.JS - Validação de dados
 * Versão: v45 - Profissional
 */

'use strict';

const Validator = {
  /**
   * Validar data
   */
  date(dateStr) {
    if (!REGEX.DATE.test(dateStr)) {
      return { valid: false, error: MESSAGES.ERROR.INVALID_DATE };
    }
    const [day, month, year] = dateStr.split('/').map(Number);
    if (year < 2020 || year > 2100) {
      return { valid: false, error: 'Ano deve estar entre 2020 e 2100' };
    }
    if (month < 1 || month > 12) {
      return { valid: false, error: 'Mês inválido' };
    }
    if (day < 1 || day > 31) {
      return { valid: false, error: 'Dia inválido' };
    }
    return { valid: true };
  },

  /**
   * Validar hora
   */
  time(timeStr) {
    if (!REGEX.TIME.test(timeStr)) {
      return { valid: false, error: MESSAGES.ERROR.INVALID_TIME };
    }
    const [h, m] = timeStr.split(':').map(Number);
    if (h < 0 || h > 23) {
      return { valid: false, error: 'Hora deve estar entre 00 e 23' };
    }
    if (m < 0 || m > 59) {
      return { valid: false, error: 'Minuto deve estar entre 00 e 59' };
    }
    return { valid: true };
  },

  /**
   * Validar email
   */
  email(email) {
    if (!email) return { valid: false, error: 'Email é obrigatório' };
    if (!REGEX.EMAIL.test(email)) {
      return { valid: false, error: 'Email inválido' };
    }
    return { valid: true };
  },

  /**
   * Validar nome
   */
  name(name) {
    if (!name) return { valid: false, error: 'Nome é obrigatório' };
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      return { valid: false, error: 'Nome deve ter pelo menos 2 caracteres' };
    }
    if (trimmed.length > LIMITS.NAME_LENGTH) {
      return { valid: false, error: `Nome deve ter no máximo ${LIMITS.NAME_LENGTH} caracteres` };
    }
    return { valid: true };
  },

  /**
   * Validar valor hora
   */
  valorHora(valor) {
    if (valor === '' || valor === null || valor === undefined) {
      return { valid: false, error: 'Valor hora é obrigatório' };
    }
    const num = Number(valor);
    if (isNaN(num)) {
      return { valid: false, error: 'Valor hora deve ser um número' };
    }
    if (num < LIMITS.VALOR_HORA_MIN) {
      return { valid: false, error: `Valor hora não pode ser menor que ${LIMITS.VALOR_HORA_MIN}` };
    }
    if (num > LIMITS.VALOR_HORA_MAX) {
      return { valid: false, error: `Valor hora não pode ser maior que ${LIMITS.VALOR_HORA_MAX}` };
    }
    return { valid: true };
  },

  /**
   * Validar adicional
   */
  adicional(valor) {
    if (valor === '' || valor === null || valor === undefined) {
      return { valid: true, value: 0 };
    }
    const num = Number(valor);
    if (isNaN(num)) {
      return { valid: false, error: 'Adicional deve ser um número' };
    }
    if (num < 0) {
      return { valid: false, error: 'Adicional não pode ser negativo' };
    }
    if (num > LIMITS.ADICIONAL_MAX) {
      return { valid: false, error: `Adicional não pode ser maior que ${LIMITS.ADICIONAL_MAX}%` };
    }
    return { valid: true, value: num };
  },

  /**
   * Validar observação
   */
  observacao(obs) {
    if (!obs) return { valid: true, value: '' };
    if (obs.length > LIMITS.OBS_LENGTH) {
      return { valid: false, error: `Observação não pode ter mais de ${LIMITS.OBS_LENGTH} caracteres` };
    }
    return { valid: true, value: obs };
  },

  /**
   * Validar configuração completa
   */
  config(cfg) {
    const nameVal = this.name(cfg.nome);
    if (!nameVal.valid) return nameVal;

    const valorVal = this.valorHora(cfg.valorHora);
    if (!valorVal.valid) return valorVal;

    return { valid: true };
  }
};
