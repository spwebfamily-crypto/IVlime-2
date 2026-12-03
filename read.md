# IVlime 2 v0.2.0 — edição Matrix

**Repositório do projeto:** [spwebfamily-crypto/IVlime-2](https://github.com/spwebfamily-crypto/IVlime-2). O IVlime 2 é mantido como projeto independente, com os créditos da base Leila abaixo.

IVlime 2 é um launcher Windows para experimentar o port de uma cópia própria do jogo. O executável local [IVlime-2.exe](IVlime-2.exe) reúne a interface e o motor preparado neste projeto. **Os arquivos do jogo não estão incluídos.**

## Iniciar

1. Abra `IVlime-2.exe` com duplo clique.
2. Na primeira utilização, abra **Library** e escolha a pasta que contém `game_scarlett_master.exe`.
3. Veja as opções em **Settings** e volte a **Play** para iniciar.

O launcher guarda a configuração em `%APPDATA%\IVlime2\config.json` e instala motor, cache, logs e dados em `%LOCALAPPDATA%\IVlime2`. A instalação de Leila permanece separada. A interface funciona sem um servidor de desenvolvimento.

## O que mudou nesta versão

- Interface escura em preto e verde lima, com iconografia geométrica inspirada em um corte de limão. O mascote foi removido.
- Fundo estático no lugar da animação contínua de partículas, reduzindo o trabalho do launcher enquanto está aberto.
- As configurações XML do jogo só são regravadas quando algum valor realmente muda. O arquivo original é guardado antes da primeira alteração.
- Um único EXE local na raiz do projeto facilita a abertura, sem navegar pelo código ou pela pasta de compilação.

## Saves

Os saves pessoais ficam em `%LOCALAPPDATA%\IVlime2\data\7952987A\saves` e **não fazem parte do commit**. Uma importação do Leila deve ser feita com o jogo fechado e com cópia de recuperação em `%LOCALAPPDATA%\IVlime2\recovery`. O EXE não transporta progresso pessoal entre computadores.

## Estado e limites

O launcher foi compilado e aberto no Windows. Nesta instalação local, a importação foi verificada por SHA-256, mas o carregamento do save dentro do jogo ainda não foi confirmado. A meta de 30 FPS renderizados ou 60 FPS apresentados com geração de quadros também não foi validada nesta versão. DLSS e geração de quadros dependem de hardware, drivers e do funcionamento do motor em cada cena.

## Compilar do código

Instale Rust, Node.js e as ferramentas C++ para Windows. Prepare o motor com `engine/build.ps1`; os binários devem estar em `launcher/src-tauri/resources/engine` antes da compilação. Depois:

```powershell
cd launcher
npm ci
npm run release
```

O resultado sai em `launcher/src-tauri/target/release/ivlime2.exe`. Para a visão geral técnica e os critérios de desempenho, consulte [README.md](README.md).

## Créditos

IVlime 2: [@spwebfamily-crypto](https://github.com/spwebfamily-crypto). Base do launcher e patches: [Leila por tshado](https://github.com/tshadofr/Leila). O motor [VIctory](https://github.com/trustno1-coder/VIctory-NVIDIA) e a pesquisa anterior [IVlime 1.0](https://github.com/spwebfamily-crypto/IVlime-1.0) mantêm seus créditos e licenças. Este projeto não é afiliado à editora do jogo.
