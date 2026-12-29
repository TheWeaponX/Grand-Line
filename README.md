# Grand Line

RPG 3D de mundo aberto em desenvolvimento com JavaScript, Three.js e Vite.

## Visão do projeto
- Mundo 3D explorável com ilhas e mar aberto.
- Chefes únicos por região, sem ondas infinitas.
- Criador de personagem e facções: piratas ou marinheiros.
- Sistema de Akuma no Mi: limite de uma fruta por personagem.
- Arquitetura preparada para uma futura experiência multiplayer persistente.

## Desenvolvimento
Requer Node.js 20+.

```bash
npm install
npm run dev
```

## Estrutura
- `src/core`: inicialização e ciclo do jogo.
- `src/data`: dados das ilhas e configurações.
- `src/systems`: regras de jogo.
- `styles`: interface.
- `docs`: arquitetura e roadmap.

**Importante:** esta branch começa a fundação modular. A migração do protótipo 3D original será feita gradualmente, preservando seus personagens, animações, ilhas, câmera e efeitos. Multiplayer ainda não está implementado.

Consulte [Arquitetura](docs/ARCHITECTURE.md) e [Roadmap](docs/ROADMAP.md).
