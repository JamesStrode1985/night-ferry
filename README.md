# Night Ferry

A single-player space combat playtest for Windows x64. The prologue includes three connected missions at Earth, Pluto and Neptune.

**[Playtest website](https://jamesstrode1985.github.io/night-ferry/)** · [Windows releases](https://github.com/JamesStrode1985/night-ferry/releases) · [Credits and notices](NOTICES.txt)

Download **[NightFerry.exe for Windows x64](https://github.com/JamesStrode1985/night-ferry/releases/download/v0.49.1/NightFerry.exe)** (249.4 MiB). It contains the complete prologue. GitHub’s source archives contain the website.

## First flight

1. Save the executable to a folder on your PC. Version 0.49.1 is unsigned.
2. Compare its SHA-256 hash with the [release checksum](https://github.com/JamesStrode1985/night-ferry/releases/download/v0.49.1/SHA256SUMS.txt). In PowerShell, from that folder, run `Get-FileHash .\NightFerry.exe -Algorithm SHA256`.
3. Start Night Ferry. Choose **New Game**, pick an empty slot and follow the highlighted switches to launch.

Use **Esc** for controls. Your campaign saves locally.

## Updating an older copy

Updates are manual. Close the game, download and verify the new EXE, then replace the old one. Launch the new file and choose **Continue** or **Load Game**. On the same Windows account, saves and settings stay under `%APPDATA%\Godot\app_userdata\Night Ferry`. Back up this folder before returning to an older version.

## New in 0.49.1

Learn four-way strafing before the first ring. Use **Q/E** to slide sideways, **Space/Ctrl** to rise or descend, **C** for countermeasures, **Z** for the cockpit panel and **B** to drift. A green sight indicates weapon range. The gold ring confirms missile lock.

Adjust fighter sensitivity under **Settings → Controls**. Friendly fighters join the escort from Haven, and the Gate console highlights the transmission and shutdown steps.
