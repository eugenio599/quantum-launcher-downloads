<div align="center">

# Quantum Launcher

**Your worlds. Your profiles. Your next adventure.**

Windows x64 · Free launcher · Offline Lifetime Premium

[**Download Windows Beta**](https://github.com/eugenio599/quantum-launcher-downloads/releases/download/v0.9.0/Quantum-Launcher-Setup-0.9.0-beta.1.exe) · [All releases](https://github.com/eugenio599/quantum-launcher-downloads/releases) · [Report an issue](https://github.com/eugenio599/quantum-launcher-downloads/issues)

</div>

Quantum is a Minecraft launcher for keeping profiles, mods, worlds, and settings organized in one workspace. The launcher opens for free with a local player name—no Quantum account, Microsoft sign-in, or launcher access code is required.

**Lifetime Premium unlocks Ultra Optimize on one Windows PC.** Premium activation works offline and does not require a licensing server, domain, or recurring subscription.

## Download and install

The current public release is **Quantum Launcher 0.9.0 Beta**, using installer version `0.9.0-beta.1`.

1. Download the Windows installer from the link above.
2. Close any running copy of Quantum Launcher.
3. Open the installer and review the installation folder.
4. Start Quantum, choose a local player name, and create a game profile.
5. Use **Game setup** to install the matching Minecraft files, Java runtime, and supported mod loader.

Setup can propose a separate **Quantum Launcher Free** folder when an automatic destination contains incomplete installation files. Profiles, worlds, mods, and backups remain in their data locations.

> This is an unsigned public beta. Automatic launcher updates are disabled; download newer versions from [Releases](https://github.com/eugenio599/quantum-launcher-downloads/releases).

<details>
<summary>Installer SHA-256</summary>

File: `Quantum-Launcher-Setup-0.9.0-beta.1.exe`

```text
03b82a7add09c884e031eaed07988923e20d93a3bc9d41b5872253a70cf60da7
```

</details>

## Features

- **Separate game profiles:** keep different worlds, mods, memory settings, and runtimes organized.
- **Game and Java setup:** download game files and a matching managed Java runtime when needed.
- **Supported loaders:** Vanilla, Fabric, supported modern Forge versions, and NeoForge for Minecraft 1.21.1.
- **Mod discovery:** browse Modrinth, inspect compatible files, and install verified dependencies. CurseForge uses configured API access or opens its website when direct access is unavailable.
- **Installed mod management:** inspect local JARs, enable or disable mods, and check declared dependencies.
- **Backups and diagnostics:** backup/restore tools, launch logs, and troubleshooting information.
- **Personalization:** themes, profile artwork, and local player customization.

Minecraft, mod, and Java downloads require an internet connection. Offline player profiles cannot authenticate to servers that require an authenticated game account.

## Free and Premium

| Capability | Free | Lifetime Premium |
| --- | :---: | :---: |
| Open the launcher without an account or access code | ✓ | ✓ |
| Local profiles, game setup, and supported loaders | ✓ | ✓ |
| Mod browsing, installed mod tools, backups, and logs | ✓ | ✓ |
| Ultra Optimize | — | ✓ |
| Per-profile optimization presets and hardware recommendations | — | ✓ |
| Supported in-game optimization controls and measurements | — | ✓ |
| Offline lifetime activation for one Windows PC | — | ✓ |

Ultra Optimize provides compatible graphics, memory, Java, and rendering controls. Its in-game companion supports **Fabric 1.21.1**; other supported instances use compatible launch-time controls. Results depend on hardware, mods, and selected settings. No fixed FPS increase is guaranteed.

## Activate Lifetime Premium

1. Open **Quantum Launcher → Premium**.
2. Click **Copy Device Code** and send it to the project owner through your purchase channel.
3. Receive your Premium code.
4. Paste it into the Premium page and click **Activate Lifetime Premium**.
5. Open **Ultra Optimize**.

Activation is saved locally, survives launcher restarts, and works offline. Each code is signed for its target PC. A Windows reinstall or device-identity change can require a replacement code from the owner.

### Owner Premium

The private **Quantum Premium Generator** lets the owner enter a client's Device Code, generate a Lifetime Premium code, and copy it for delivery. Its **Activate Owner Premium on this PC** action enables the owner's lifetime membership locally.

The Generator and its recovery key are private owner tools. **They are not client downloads and must not be uploaded to this public repository or a public release.** Offline licensing does not provide remote revocation.

## Mod catalog redesign — in progress

The next Discover experience is being developed with Quantum's own visual identity:

- [ ] Mods, Modpacks, Resource Packs, and Shaders in one catalog.
- [ ] Project icons, descriptions, author avatars, and author profiles.
- [ ] List/grid views, category filters, sorting, and saved projects.
- [ ] Detailed project pages with galleries, compatible versions, and release information.
- [ ] Faster installation with clear compatibility and dependency feedback.

These redesign items are **not part of the current 0.9.0 Beta download**.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Setup cannot use a folder | Choose an empty folder or a recognized Quantum installation. Review `%TEMP%\quantum-launcher-setup.log`. |
| A mod has no compatible version | Check the selected profile's Minecraft version and loader, then review the project's available files. |
| CurseForge direct browsing is unavailable | Use Modrinth or the CurseForge website option. |
| A Premium code is rejected | Paste the complete code and confirm that it was issued for this launcher's Device Code. |
| A game fails to launch | Open Launch logs and Diagnostics. Include the game version and loader when reporting the issue. |

When reporting an issue, include the launcher version, Windows version, game version, loader, steps to reproduce, and the relevant error/log excerpt. Do not post private issuer keys, recovery files, or personal information.

## Repository and release policy

This repository hosts public release downloads and documentation. The current development source bundle and private owner tools are distributed separately.

Production signing and release authorization remain separate from beta documentation. See [RELEASE-AUTHORIZATION.md](RELEASE-AUTHORIZATION.md) for the repository's publication policy.

Thanks to the mod creators and the Modrinth and CurseForge communities that make Minecraft customization possible.
