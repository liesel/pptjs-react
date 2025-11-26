# Sistema de Apresentações FCamara - React

Sistema moderno de apresentações desenvolvido em React, migrado do sistema original baseado em p5.js.

## 🚀 Características

- **Interface moderna**: Desenvolvida com React 18 e Hooks
- **Animações suaves**: Utilizando Framer Motion
- **Efeitos visuais**: Grafismos flutuantes animados de fundo
- **Navegação intuitiva**: Controles de teclado e mouse
- **Responsivo**: Funciona em desktop, tablet e mobile
- **Tipos de slides variados**: Cover, Content, Long Text, Image Center e Closing

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior recomendada)
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório (se ainda não fez)
2. Navegue até a pasta do projeto React:

```bash
cd react
```

3. Instale as dependências:

```bash
npm install
```

## 🎯 Como Executar

### Modo Desenvolvimento

Para executar em modo desenvolvimento com hot reload:

1. **Terminal 1** - Inicie o servidor backend:

```bash
npm run server
```

2. **Terminal 2** - Inicie o servidor de desenvolvimento do Vite:

```bash
npm run dev
```

3. Abra o navegador em `http://localhost:5173`

### Modo Produção

Para compilar e executar em modo produção:

```bash
npm start
```

Isso irá:
1. Compilar a aplicação React
2. Iniciar o servidor Express
3. Servir a aplicação em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
react/
├── public/
│   └── assets/           # Imagens, logos e grafismos
├── src/
│   ├── components/       # Componentes React
│   │   ├── common/       # Componentes reutilizáveis (Button, Toast, Modal)
│   │   ├── editor/       # Componentes do editor (em desenvolvimento)
│   │   └── presentation/ # Componentes da apresentação
│   ├── contexts/         # Contextos React (SlidesContext, PresentationContext)
│   ├── hooks/            # Hooks customizados
│   ├── pages/            # Páginas (Presentation, Editor)
│   ├── services/         # Serviços (API, Storage)
│   ├── styles/           # Estilos globais e tema
│   └── utils/            # Utilitários
├── server/               # Servidor Express
│   ├── data/            # Dados dos slides (JSON)
│   └── index.js         # Servidor principal
└── package.json
```

## 🎨 Tipos de Slides

### 1. Cover Slide
Slide de capa com título, subtítulo e lista de conteúdo centralizado.

### 2. Content Slide
Slide de conteúdo com título, subtítulo, bullets e opcionalmente uma imagem.

### 3. Long Text Slide
Slide para textos mais longos e descritivos.

### 4. Image Center Slide
Slide focado em uma imagem grande centralizada.

### 5. Closing Slide
Slide de encerramento com logo animado.

## ⌨️ Atalhos de Teclado

Durante a apresentação:

- **→ / ↓ / Espaço**: Próximo slide
- **← / ↑**: Slide anterior
- **Home**: Primeiro slide
- **End**: Último slide
- **Esc**: Sair da apresentação

## 🎯 Rotas

- `/` - Apresentação (modo fullscreen)
- `/editor` - Editor de slides (em desenvolvimento)

## 🔄 API Endpoints

- `GET /api/slides` - Carrega os slides e configuração
- `POST /api/slides` - Salva os slides e configuração

## 📝 Editando Slides

Os slides são armazenados em `server/data/slides-data.json`. Você pode editar este arquivo diretamente para modificar os slides.

Exemplo de estrutura:

```json
{
  "config": {
    "logoPath": "/assets/fcamara-logo-branco.png",
    "showLogo": true
  },
  "slides": [
    {
      "type": "cover",
      "title": "Título do Slide",
      "subtitle": "Subtítulo",
      "content": ["Item 1", "Item 2"]
    }
  ]
}
```

## 🛠️ Tecnologias Utilizadas

### Frontend
- React 18
- React Router DOM
- Framer Motion (animações)
- Axios (requisições HTTP)

### Backend
- Express.js
- CORS

### Build & Dev
- Vite
- ESLint

## 📚 Próximos Passos

- [ ] Implementar componentes completos do Editor
- [ ] Adicionar drag-and-drop para reordenar slides
- [ ] Implementar upload de imagens
- [ ] Adicionar temas/templates customizáveis
- [ ] Implementar exportação para PDF
- [ ] Adicionar modo apresentador com notas

## 🐛 Problemas Conhecidos

- Editor ainda está em desenvolvimento básico
- Algumas animações podem ter performance reduzida em dispositivos mais antigos

## 📄 Licença

Este projeto faz parte do sistema de apresentações da FCamara.

## 👥 Contribuindo

Para contribuir com o projeto:

1. Crie uma branch para sua feature
2. Faça commit das suas mudanças
3. Envie um pull request

## 📞 Suporte

Para dúvidas ou problemas, entre em contato com a equipe de desenvolvimento.
