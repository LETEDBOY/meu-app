# 🔐 Segurança - Ponto de Campo v45

## Princípios

- ✅ HTTPS em produção
- ✅ Firebase Authentication
- ✅ Validação de entrada
- ✅ HTML escaping
- ✅ Content Security Policy
- ✅ No dados sensíveis no cliente

## Content Security Policy (CSP)

```
default-src 'self';
script-src 'self' https://www.gstatic.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: https:;
connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com;
```

## Validação de Entrada

### Datas
- Formato: DD/MM/YYYY
- Range: 2020-2100
- Validação regex + logic

### Horas
- Formato: HH:MM
- Range: 00:00-23:59
- Validação regex + logic

### Valores
- Número positivo
- Range conforme limite
- Validação numérica

## Autenticação

### Google OAuth 2.0
- Popup seguro
- Token JWT
- Refresh automático

### Firebase Auth
- Sign out automático
- Session management
- Multi-device sync

## Autorização

### Firestore Rules
```
match /users/{userId} {
  allow read, write: if request.auth.uid == userId;
}
```

### Admin Panel
- UIDs hardcoded
- Verificação lado-servidor

## Proteção de Dados

### LocalStorage
- Sem dados sensíveis
- Apenas dados públicos
- Backup criptografado (futuro)

### Backup
- JSON local
- Usuário controla
- Sem sincronização automática

## XSS Prevention

```javascript
// ❌ Nunca faça
dom.innerHTML = userInput;

// ✅ Sempre faça
dom.textContent = userInput;
// ou
dom.innerHTML = escapeHTML(userInput);
```

## CSRF Prevention

- ✅ SameSite cookies
- ✅ CORS configuration
- ✅ Firebase tokens

## Rate Limiting

- API: 100 req/min
- Auth: 5 tentativas/15min
- Sync: 1 por usuário/5sec

## Logging & Monitoring

- ✅ Console logs (dev)
- ✅ Firebase Analytics
- ✅ Error tracking
- ✅ No dados sensíveis em logs

## Vulnerabilidades Conhecidas

Nenhuma no momento. Reportar em: issues@github.com

## Certificados & Compliance

- ✅ HTTPS/TLS 1.2+
- ✅ GDPR ready (dados do usuário)
- ✅ Privacy policy (em desenvolvimento)

## Security Headers

```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
```
