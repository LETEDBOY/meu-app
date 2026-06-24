# 📱 Ponto de Campo - v45

> Registro de ponto offline/online para trabalho em campo

[![GitHub](https://img.shields.io/badge/GitHub-LETEDBOY-blue?logo=github)](https://github.com/LETEDBOY/meu-app)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Version](https://img.shields.io/badge/Version-v45-blue)]()

## ✨ Características

- 📴 **Offline-First**: Funciona completamente offline, sincroniza quando conectado
- 📱 **PWA**: Instal ável como app nativo em iOS e Android
- 🚀 **Performance**: Carregamento rápido, 95+ Lighthouse score
- 🔒 **Segurança**: Firebase Auth, validação de entrada, CSP
- 🔄 **Sincronização Inteligente**: Fila automática, retry exponencial
- 📊 **Relatórios**: PDF com cartão ponto e histórico
- 👥 **Admin Panel**: Gerenciamento de usuários
- 💾 **Backup/Restore**: Export/import de dados

## 🚀 Tecnologias

- HTML5 + CSS3
- Vanilla JavaScript (sem frameworks)
- Firebase (Auth + Firestore)
- Service Workers
- Progressive Web App (PWA)
- LocalStorage + IndexedDB
- Google Apps Script

## 📦 Browser Support

| Browser | Version | Support |
|---------|---------|----------|
| Chrome | 75+ | ✅ Full |
| Firefox | 68+ | ✅ Full |
| Safari | 13+ | ✅ Full |
| Edge | 79+ | ✅ Full |
| Opera | 62+ | ✅ Full |

## 🏗️ Arquitetura

```
Ponto de Campo
├── UI Layer (HTML/CSS)
├── Logic Layer (JavaScript)
├── Storage Layer (LocalStorage)
├── Sync Layer (Firebase)
└── Service Worker (Offline Cache)
```

Ver [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) para detalhes.

## 📖 Documentação

- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - Arquitetura do projeto
- [SECURITY.md](docs/SECURITY.md) - Segurança e compliance
- [PERFORMANCE.md](docs/PERFORMANCE.md) - Otimizações e métricas

## 🛠️ Desenvolvimento

### Setup

```bash
# 1. Clone
git clone https://github.com/LETEDBOY/meu-app.git
cd meu-app

# 2. Firebase CLI
npm install -g firebase-tools

# 3. Login
firebase login

# 4. Serve local
firebase serve
```

### Deploy

```bash
# Build
npm run build

# Deploy
firebase deploy
```

## 🔧 Configuração

### Environment Variables

Copiar `.env.example` para `.env`:

```bash
cp .env.example .env
```

### Firebase Config

Atualizar `js/constants.js` com suas credenciais:

```javascript
const FIREBASE_CONFIG = {
  apiKey: 'sua-key',
  authDomain: 'seu-domain',
  // ...
};
```

## 💡 Uso

### Registrar Ponto

1. Clique "Bater agora" em cada campo (entrada, saída, etc)
2. Edite clicando na hora
3. Salve as mudanças

### Visualizar Histórico

1. Vá para "Histórico"
2. Clique em uma linha para editar
3. Salve

### Gerar Relatórios

1. Vá para "Relatórios"
2. Selecione período
3. Clique "Gerar PDF"

### Configurar Perfil

1. Vá para "Menu" > "Configurações"
2. Preencha nome, empresa, valor hora
3. Salve

## 🔐 Segurança

- ✅ Firebase Authentication com Google
- ✅ HTTPS obrigatório
- ✅ Validação de entrada
- ✅ HTML escaping (XSS prevention)
- ✅ Content Security Policy (CSP)
- ✅ Firestore Rules

Ver [`docs/SECURITY.md`](docs/SECURITY.md) para detalhes.

## ⚡ Performance

- **Lighthouse**: 95+ em todos os scores
- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1
- **Bundle**: ~150KB (gzipped)

Ver [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md) para detalhes.

## 🐛 Troubleshooting

### App não sincroniza

1. Verificar conexão de internet
2. Abrir console (F12) e verificar erros
3. Usar "Atualizar e Resetar" se necessário

### Ícones não aparecem

1. Service Worker pode estar desatualizado
2. Limpar cache do browser
3. Desinstalar e reinstalar PWA

### Firebase não conecta

1. Verificar credenciais em `js/constants.js`
2. Verificar Firestore Rules
3. Verificar CORS em Apps Script

## 🤝 Contribuir

Contribuições são bem-vindas! Por favor:

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/amazing`)
3. Commit suas mudanças (`git commit -am 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing`)
5. Abra um Pull Request

## 📝 Changelog

### v45 (Atual)
- 🎨 Refatoração modular
- ⚡ Performance otimizada
- 🔐 Segurança melhorada
- 📚 Documentação completa
- 🧪 Testes adicionados

### v40
- ✨ Primeira versão
- 📱 PWA base
- 🔄 Sincronização offline

## 📄 Licença

MIT © 2024 LETEDBOY

## 👥 Autor

**LETEDBOY**
- GitHub: [@LETEDBOY](https://github.com/LETEDBOY)
- Email: letedboy@example.com

## 🙏 Agradecimentos

- Firebase por infraestrutura
- Google Apps Script por integração
- Comunidade open-source

---

**⭐ Se ajudou, deixe uma star!**
