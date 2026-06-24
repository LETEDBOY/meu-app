# 🏗️ Arquitetura - Ponto de Campo v45

## Visão Geral

O Ponto de Campo é uma Progressive Web App (PWA) construída com uma arquitetura **offline-first** e **modular**.

## Estrutura de Pastas

```
meu-app/
├── index.html              # HTML principal (reduzido)
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker
├── firebase.json           # Configuração Firebase Hosting
├── css/
│   ├── theme.css          # Cores e variáveis CSS
│   └── style.css          # Estilos principais
├── js/
│   ├── constants.js       # Constantes globais
│   ├── utils.js           # Funções utilitárias
│   ├── storage.js         # LocalStorage
│   ├── validator.js       # Validação de dados
│   ├── db.js              # Firebase/Firestore
│   ├── auth.js            # Autenticação
│   ├── ui.js              # UI rendering
│   ├── sync.js            # Sincronização
│   ├── analytics.js       # Analytics
│   └── app.js             # App principal
├── security/
│   └── csp.js             # Content Security Policy
├── docs/
│   ├── ARCHITECTURE.md    # Este arquivo
│   ├── SECURITY.md        # Segurança
│   └── PERFORMANCE.md     # Performance
└── README.md              # Documentação geral
```

## Fluxo de Dados

```
┌─────────────────┐
│  Browser User   │
└────────┬────────┘
         │
    ┌────▼─────────────────┐
    │  UI Layer (index.html)│
    │  + ui.js             │
    └────┬─────────────────┘
         │
    ┌────▼──────────────┐
    │  App Logic        │
    │  (app.js)         │
    └────┬──────────────┘
         │
    ┌────▼──────────────────┐
    │  Storage Layer        │
    │  (storage.js)         │
    │  (localStorage)       │
    └────┬──────────────────┘
         │
    ┌────▼──────────────────┐
    │  Sync Layer           │
    │  (sync.js)            │
    └────┬───────┬──────────┘
         │       │
    ┌────▼─┐ ┌──▼──────┐
    │ Offline│  │Firebase │
    │ Queue  │  │Firestore│
    └────────┘  └─────────┘
```

## Módulos Principais

### 1. **constants.js** (Configuração)
- URLs, timeouts, limites
- Mensagens multilíngues
- Cores e temas
- Feature flags

### 2. **utils.js** (Utilitários)
- Formatação de datas
- Formatação de valores
- Validação
- Logging

### 3. **storage.js** (LocalStorage)
- Salvar/carregar dados
- Backup/restore
- Export/import JSON

### 4. **validator.js** (Validação)
- Validar datas
- Validar horas
- Validar emails
- Validar valores

### 5. **db.js** (Firebase)
- Autenticação
- Firestore CRUD
- Transações

### 6. **sync.js** (Sincronização)
- Fila de sincronização
- Retry automático
- Conflict resolution

### 7. **ui.js** (Interface)
- Renderizar elementos
- Atualizar DOM
- Event listeners

### 8. **app.js** (Principal)
- Orquestração
- Ciclo de vida
- Event handling

## Offline-First Strategy

1. **Dados locais primeiro**: Todos os dados são armazenados em localStorage
2. **Sincronização automática**: Quando online, sincroniza automaticamente
3. **Fila de operações**: Operações pendentes são armazenadas em uma fila
4. **Retry automático**: Tenta reenviar a cada 60 segundos quando online

## Service Worker Strategy

- **Cache-First**: Assets estáticos (CSS, JS)
- **Network-First**: HTML dinâmico
- **Stale-While-Revalidate**: APIs

## Fluxo de Autenticação

```
1. Usuário clica "Entrar com Google"
2. Firebase Auth popup
3. Google login
4. Firestore verifica status
5. Se status = 'ativo', carrega app
6. Se status = 'pendente', mostra espera
7. Se status = 'suspenso', bloqueia
```

## Ciclo de Vida da Aplicação

```
1. BOOT: localStorage → UI offline
2. INIT: Firebase init em background
3. AUTH: Login Google
4. SYNC: Carregar dados do servidor
5. RENDER: Renderizar UI
6. LISTEN: Event listeners
7. ONLINE: Sincronização contínua
```

## Error Handling

```javascript
try {
  // operação
} catch (error) {
  logError(error);
  showToast(MESSAGES.ERROR.NETWORK);
  // fallback
}
```

## Performance Optimizations

- ✅ Lazy loading
- ✅ Code splitting
- ✅ Debounce/Throttle
- ✅ Efficient DOM updates
- ✅ Minimal reflows/repaints
- ✅ Service Worker caching

## Security Measures

- ✅ HTTPS obrigatório
- ✅ Firebase authentication
- ✅ Input validation
- ✅ HTML escaping
- ✅ CSP headers
- ✅ No inline scripts

## Testing Strategy

- Unit tests (funções)
- Integration tests (módulos)
- E2E tests (fluxos)
- Offline tests
- Network throttling tests

## Deployment

```bash
# Build
npm run build

# Deploy Firebase
firebase deploy
```
