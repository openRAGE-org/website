+++
title = "OpenRAGE for Linux"
description = "Download OpenRAGE for Linux as AppImage, Flatpak or .tar.gz archive, and how to start each format."

[extra]
lead = "Three formats for x86-64. All hold the GUI, the command line and the example plugins. Not sure? Take the AppImage."
toc = true
+++

{{ <linux_downloads /> }}

Next step: [set up your game](@/getting-started.md#set-up-your-game).

## AppImage

Make the file executable and start it; it opens the GUI. `--cli` in front of the arguments runs the command line
instead:

```
chmod +x openrage-*-x86_64.AppImage
./openrage-*-x86_64.AppImage
./openrage-*-x86_64.AppImage --cli ls x64a.rpf
```

If it does not start because FUSE is missing, start it with `--appimage-extract-and-run`.

## Flatpak

Installing the bundle also fetches the runtime it needs (`org.freedesktop.Platform`) from Flathub. Afterwards
OpenRAGE is in the application menu, and OpenRAGE plugins (`.orp`) and OpenIV packages (`.oiv`) open in it with a
double-click.

```
flatpak install --user openrage-*-x86_64.flatpak
flatpak run io.github.Two_Play.OpenRAGE
flatpak run --command=openrage io.github.Two_Play.OpenRAGE ls x64a.rpf
```

The Flatpak may read the whole file system, so it finds games in other Steam libraries, Flatpak Steam, Heroic or
Lutris and can write next to them. It keeps its settings and keys apart from the other formats, in
`~/.var/app/io.github.Two_Play.OpenRAGE`; set up the game once more after switching formats.

## Archive (.tar.gz)

Unpack it and start the GUI, or `openrage` for the command line. `openrage.desktop` and `openrage.png` in the
archive add a menu entry if you like.

```
tar -xzf openrage-*-linux-x86_64.tar.gz
cd openrage-*-linux-x86_64
./openrage-gui
```

## Check the download

Put `SHA256SUMS.txt` next to the file you downloaded:

```
sha256sum --check --ignore-missing SHA256SUMS.txt
```
