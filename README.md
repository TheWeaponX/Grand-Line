# Grand Line

RPG 3D de mundo aberto em desenvolvimento com JavaScript, Three.js e Vite.

## Direção do projeto
- Exploração 3D de ilhas e mar aberto.
- Chefes regionais no lugar de ondas infinitas.
- Personagens selecionáveis, facções pirata/marinheiro e habilidades de Akuma no Mi.
- Regra de mundo: cada personagem pode possuir apenas uma Akuma no Mi.
- Preparação arquitetural para multiplayer persistente e possível migração futura para Unreal Engine.

## Desenvolvimento
Requer Node.js 20+.

```bash
npm install
npm run dev
```

## Estrutura
- `src/core`: inicialização, cena, câmera e ciclo principal.
- `src/data`: ilhas, personagens, frutas, facções e chefes.
- `src/systems`: regras de jogo.
- `styles`: interface.
- `docs`: arquitetura e roadmap.

## Estado real
Esta branch contém a fundação modular e a extração inicial dos dados do protótipo original. O renderizador atual ainda é uma base 3D simplificada: o rig articulado, os construtores exclusivos das ilhas, o combate completo, as animações e os controles avançados ainda precisam ser migrados. Não há multiplayer implementado.

O objetivo da migração é preservar o protótipo 3D existente, não substituí-lo por uma demo reduzida. Veja [Roadmap](docs/ROADMAP.md) para acompanhar o que falta.
