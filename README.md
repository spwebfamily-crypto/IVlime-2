# IVlime 2 (development preview)

**Guia em português:** [read.md](read.md).

**Project repository:** [spwebfamily-crypto/IVlime-2](https://github.com/spwebfamily-crypto/IVlime-2). IVlime 2 is maintained as an independent project; its Leila base remains credited below.

IVlime 2 is a Windows launcher and compatibility-port experiment based on [Leila](https://github.com/tshadofr/Leila), with research from [IVlime 1.0](https://github.com/spwebfamily-crypto/IVlime-1.0). The launcher bundles the open-source engine in one EXE. It does **not** contain the game or its assets. Select your own game folder once, then use Play.

**Current state:** the launcher has isolated IVlime 2 configuration, cache and save locations, a conservative NVIDIA 6 GB profile, and DirectX 12. The 6 GB profile is experimental. The targets of 30 rendered FPS and 60 presented FPS with 2x frame generation have **not** been validated. Do not treat generated frames as rendered frames. AMD, Intel and Vulkan are outside this first preview.

## First use

1. Build the launcher as described below. The engine is embedded only if `launcher/src-tauri/resources/engine/victory.exe` and its matching `engine.txt` are present at build time.
2. Select the directory containing `game_scarlett_master.exe`, or set `IVLIME_GAME_DIR` for local development. The public EXE does not contain a personal game path.
3. Check the detected GPU profile and press Play. Shader preparation may take time on the first run.

Settings, cache, logs, saves and engine files go under `%APPDATA%\IVlime2` and `%LOCALAPPDATA%\IVlime2`. Existing Leila and IVlime installations are separate. No save import is automatic.

## Build

On Windows, install Rust, Node.js, Git, and the Windows C++ build tools. Use `engine/build.ps1` to build the pinned V engine plus Leila's ordered patches. That script places the executable and FidelityFX DLLs under `launcher/src-tauri/resources/engine`; do not commit those binaries. Then run:

```powershell
cd launcher
npm ci
npm run build
npm run release
```

The resulting `ivlime2.exe` is under `launcher/src-tauri/target/release`. The game files are never packaged. Dependency downloads must be from their official sources with integrity checks.

## Validation gate

The release target on the reference RTX 4060 8 GB / 32 GB PC is at least 30 **rendered** FPS at 1080p output (upscaling allowed), p95 frame time at most 40 ms, and at least 60 **presented** FPS with verified 2x frame generation. Test three 60-second passes each in an interior, traffic street and coast/water, then 20 minutes of continuous gameplay. Keep the same save and settings, distinguish cold and warm cache, and inspect image correctness and pipeline failures. A 6 GB card needs real hardware testing before it can be called supported.

Run `scripts/Measure-IVlime.ps1 -Log <game-log>` for rendered FPS, p95 frame time, texture waits and recorded graphics mode. Presented FPS needs an independent presentation trace; the script deliberately leaves that field empty.

## Credits and license

IVlime 2: [@spwebfamily-crypto](https://github.com/spwebfamily-crypto). Base launcher and engine patches: [Leila by tshado](https://github.com/tshadofr/Leila). Underlying [VIctory](https://github.com/trustno1-coder/VIctory-NVIDIA) and [FoxHound](https://github.com/spwebfamily-crypto/IVlime-1.0) contributors retain their credits. This source is GPL-3.0-or-later; see [LICENSE](LICENSE). NVIDIA Streamline, AMD FidelityFX and Microsoft runtimes have their own licenses.

The project is unaffiliated with the game's publisher and does not distribute game files.
