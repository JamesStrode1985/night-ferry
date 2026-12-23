# Night Ferry

A single-player space combat playtest for Windows x64. The prologue includes three connected missions at Earth, Pluto and Neptune.

**[Playtest website](https://jamesstrode1985.github.io/night-ferry/)** · [Windows releases](https://github.com/JamesStrode1985/night-ferry/releases) · [Credits and notices](NOTICES.txt)

Download **[NightFerry.exe for Windows x64](https://github.com/JamesStrode1985/night-ferry/releases/download/v0.49.2/NightFerry.exe)** (249.4 MiB). It contains the complete prologue. GitHub’s source archives contain the website.

## First flight

1. Save the executable to a folder on your PC. Version 0.49.2 is unsigned.
2. Compare its SHA-256 hash with the [release checksum](https://github.com/JamesStrode1985/night-ferry/releases/download/v0.49.2/SHA256SUMS.txt). In PowerShell, from that folder, run `Get-FileHash .\NightFerry.exe -Algorithm SHA256`.
3. Start Night Ferry. Choose **New Game**, pick an empty slot and follow the highlighted switches to launch.

Use **Esc** for controls. Your campaign saves locally.

## Updating an older copy

If you have 0.49.1 or earlier, download this release manually to get the update checker. Verify the file, close the game and replace the old EXE. Launch the new file and choose **Continue** or **Load Game**. On the same Windows account, saves and settings stay under `%APPDATA%\Godot\app_userdata\Night Ferry`. Back up this folder before returning to an older version.

## New in 0.49.2

The title screen checks GitHub once per launch. When a newer Windows build is available, click **Download**, press **U** or use **Y** on a controller. The browser downloads the new EXE. You still choose when to close the game and replace the old file.

You can keep playing offline. To skip the check entirely, launch with `NightFerry.exe -- --offline`.
