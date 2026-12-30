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

Abra o endereço local exibido pelo Vite (normalmente `http://localhost:5173`). Clique em **Começar a explorar**. Use `W`, `A`, `S`, `D` para andar, `Shift` para correr e `1` a `5` para alternar entre as regiões. Para encerrar, volte ao terminal e pressione `Ctrl + C`.

## Estrutura
- `src/core`: inicialização, cena, câmera e ciclo principal.
- `src/entities`: modelos procedurais e rigs articulados.
- `src/data`: ilhas, personagens, frutas, facções e chefes.
- `src/systems`: regras de jogo.
- `styles`: interface.
- `docs`: arquitetura e roadmap.

## Jogar pelo navegador

O deploy automático está configurado para a branch `dev` usando GitHub Pages. Após habilitar Pages com a fonte **GitHub Actions** nas configurações do repositório e a primeira execução terminar com sucesso, o jogo ficará disponível em:

`https://theweaponx.github.io/Grand-Line/`

Cada novo push em `dev` dispara uma nova publicação.

## Estado real
Esta branch contém a fundação modular, os dados extraídos do protótipo e a primeira migração do personagem articulado. O personagem agora tem cabeça, rosto, tronco, braços, mãos, pernas e animação procedural básica de caminhada/corrida. Ainda faltam os construtores exclusivos das ilhas, combate completo, habilidades, inimigos visuais e controles avançados. Não há multiplayer implementado.

O objetivo da migração é preservar o protótipo 3D existente, não substituí-lo por uma demo reduzida. Veja [Roadmap](docs/ROADMAP.md) para acompanhar o que falta.
