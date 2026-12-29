# Arquitetura
Projeto em JavaScript ES Modules, Vite e Three.js. As regras não devem depender diretamente do HTML ou da implementação gráfica.

- **core:** inicialização, cena, câmera, renderização e ciclo principal.
- **data:** configurações declarativas de ilhas, personagens, frutas, facções e chefes.
- **entities:** jogador, NPCs, inimigos e chefes 3D.
- **systems:** movimento, combate, progressão, frutas, facções, missões e chefes.
- **ui:** HUD, menus, inventário e criação de personagem.
- **world:** oceano, ilhas, portos e construções.

A futura migração para Unreal exigirá reimplementar a apresentação e integração, mas regras, dados e design documentados poderão servir de referência.

O cliente atual é local. Multiplayer persistente exigirá servidor autoritativo, autenticação, persistência e sincronização.