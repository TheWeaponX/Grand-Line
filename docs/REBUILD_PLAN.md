# Plano de reconstrução — Grand Line

## Regra principal

O arquivo original `one_piece_3d_boss_test.html` é a referência de implementação e de qualidade visual. A fundação modular criada depois não deve substituir nem redefinir o jogo. Toda migração precisa preservar o comportamento existente antes de acrescentar sistemas novos.

## O que existe no protótipo original

- Cena Three.js 3D com câmera em terceira pessoa, oceano, iluminação, sombras, toon shading, contornos e bloom.
- Cinco regiões: Vila Cocoyashi, Arlong Park, Baratie, Alabasta e Grand Line.
- Cinco personagens selecionáveis com atributos e rigs articulados.
- Locomoção com caminhada, corrida, pulo, pulo duplo, planar, agachar, slide e esquiva.
- Combate corpo a corpo com combo de três golpes.
- Seis Akuma no Mi com quatro habilidades cada, efeitos e cooldowns.
- Inimigos com tipos distintos, barra de chefe, progressão, XP e Beli.
- Loja de frutas, inventário, troca de região, HUD, pausa e controles móveis.

## Estratégia de migração

### Fase 0 — Congelar a referência
- [x] Recuperar o HTML original de 2.751 linhas como fonte de referência.
- [ ] Guardar uma cópia imutável do original dentro do repositório antes de refatorar.
- [ ] Registrar uma captura/descrição do comportamento visual e dos controles.

### Fase 1 — Recuperar a experiência original
- [ ] Fazer a versão publicada abrir o jogo original, não a demo reduzida.
- [ ] Conferir carregamento, seleção de personagem, seleção de fruta e início da partida.
- [ ] Verificar controles de teclado, mouse e toque.
- [ ] Corrigir regressões apenas depois de reproduzi-las.

### Fase 2 — Modularizar sem perder recursos
Extrair por responsabilidade, validando a cada etapa:
1. Configuração, dados e constantes.
2. Cena, renderização, câmera, iluminação e pós-processamento.
3. Modelos, materiais, rig e animações.
4. Ilhas, cenário, NPCs e inimigos.
5. Entrada, movimento e câmera.
6. Combate, combos, dano e efeitos.
7. Frutas, habilidades, cooldowns e inventário.
8. Progressão, economia, loja, HUD e menus.

### Fase 3 — Melhorias de design já decididas
- Um chefe principal por região em vez de ondas infinitas.
- Frutas encontradas no mundo, não entregues automaticamente na criação do personagem.
- Regra de apenas uma Akuma no Mi por personagem; consumir outra tem consequência permanente conforme a regra do universo do jogo.
- Escolha entre pirata e marinheiro.
- Mundo preparado para multiplayer persistente, sem simular multiplayer antes de existir servidor.

### Fase 4 — Expansão
- Persistência de personagem e progresso.
- Multiplayer autoritativo no servidor.
- Mais regiões, chefes, NPCs e atividades.
- Avaliar migração para Unreal Engine somente quando a experiência e os sistemas estiverem estáveis.

## Critério de aceite

Uma etapa só é considerada concluída quando o recurso correspondente do protótipo original continua funcionando na versão modular. Compilar sem erro não é suficiente: é necessário testar a experiência no navegador. Não marcar como testado algo que não foi executado.
