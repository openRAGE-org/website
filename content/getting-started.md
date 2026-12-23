+++
title = "Getting started"
description = "Switch from OpenIV in minutes: download OpenRAGE for Linux, Windows or macOS and set up GTA V, GTA IV or Red Dead Redemption 2 with keys from your own copy."

[extra]
docs = true
lead = "Download OpenRAGE and set up your game in a few minutes."
toc = true
+++

## Download a release

> [!IMPORTANT]
> OpenRAGE is in beta and can still contain bugs, so keep a backup of files that matter to you. If something goes
> wrong, please [report it](https://github.com/Two-Play/openrage/issues/new/choose).

Ready-made builds for **Linux** (x86-64: AppImage, Flatpak or `.tar.gz`), **Windows** (x86-64) and, as a preview, **macOS**
(Apple silicon) are on the [releases page](https://github.com/Two-Play/openrage/releases/latest).

{{ <downloads /> }}

<div class="os-tabs">
<div class="os-panel" data-os="linux">

### Linux

Three formats for x86-64; all hold the GUI, the command line and the example plugins.

| Format | Good for | Start |
|---|---|---|
| **AppImage** | most distributions: one file, nothing to install | the file itself |
| **Flatpak** | a menu entry, `.oiv` and `.orp` files open with a double-click | application menu |
| **Archive** (`.tar.gz`) | glibc 2.35 or newer, a folder you manage yourself | `./openrage-gui` |

Downloads and the first start of each format: **[OpenRAGE for Linux](@/linux.md)**.

</div>
<div class="os-panel" data-os="windows">

### Windows

Unzip the archive (right-click → *Extract All…*) and start `openrage-gui.exe`; `openrage.exe` is the command line.
The program is not signed yet, so Windows SmartScreen may ask first: *More info* → *Run anyway*. Nothing else needs
to be installed: the programs carry the Visual C++ runtime inside.

To check the download, compare its hash in PowerShell with the line in `SHA256SUMS.txt`:

```
Get-FileHash .\openrage-*-windows-x86_64.zip -Algorithm SHA256
```

</div>
<div class="os-panel" data-os="macos">

### macOS

> [!NOTE]
> The macOS build is a preview: it is built and tested automatically, but has seen little use on real
> Macs yet. Please [report problems](https://github.com/Two-Play/openrage/issues/new/choose).

Unpack the archive. The programs are not signed by an Apple developer account, so macOS blocks them the first time;
remove the download mark in Terminal, then start the GUI, or `openrage` for the command line:

```
tar -xzf openrage-*-macos-arm64.tar.gz
cd openrage-*-macos-arm64
xattr -dr com.apple.quarantine .
./openrage-gui
```

The games do not run on macOS themselves, so OpenRAGE cannot find them on its own: choose the game folder by hand,
for example a copy from a Windows PC, an external drive, or the folder inside CrossOver or Whisky.

To check the download, compare its hash with the line in `SHA256SUMS.txt`:

```
shasum -a 256 openrage-*-macos-arm64.tar.gz
```

</div>
</div>

## Updating

OpenRAGE looks for a new version when it starts (at most once a day) and shows a notice above the file list when there
is one:

- **Update now** downloads the release file that fits your download, checks it against the release's
  `SHA256SUMS.txt` and puts it in place: the AppImage, or the files of the unpacked `.tar.gz` or `.zip` folder. Files you
  added yourself, such as plugins, stay. **Restart now** starts the new version.
- **What's new…** opens the release notes; **Not now** skips that version.
- The **Flatpak** and versions you built yourself only get the notice and a link: update them the way you installed
  them.

**Help → Check for updates…** asks at any time. **Settings → Behaviour → Updates** turns the check at start off or
offers pre-releases (betas and release candidates) too. On the command line: `openrage update` (`--check` only tells,
`--pre` includes pre-releases).

> [!NOTE]
> The updater arrived after version 0.7.0. From 0.7.0 or older, download the new version by hand once.

## Set up your game

### GTA V

<div class="callout">

**On first start, OpenRAGE opens a setup dialog.** It finds your Steam installation and takes the archive keys from
your own copy of the game: check the game folder and click **Open**. For GTA V Legacy that is usually all.

</div>

- **GTA V Enhanced** (`GTA5_Enhanced.exe`) no longer stores all keys in the executable, and **some updates of GTA V
  Legacy** (`GTA5.exe`) do not either. The setup then asks for a key blob (`magic.dat`). OpenRAGE ships no keys; it
  uses the key blob of [CodeWalker](https://github.com/dexyfex/CodeWalker), the same one for both editions:
  - click **Download…** beside *Key blob* and confirm: OpenRAGE downloads
    [`magic.dat` from CodeWalker's repository](https://github.com/dexyfex/CodeWalker/blob/master/CodeWalker.Core/Resources/magic.dat),
    checks that it is that exact file and saves it in its settings folder; or
  - download it yourself from that link and choose it with **Browse…**.

  The key blob is decrypted with the key from *your* executable and checked against `common.rpf` before it is used.
  Keys set up before for another GTA V folder are tried first: if they open this game's archives, no key blob is
  needed.
- The keys are cached once, at `~/.config/openrage/gtav.keys` (Linux; Flatpak:
  `~/.var/app/io.github.Two_Play.OpenRAGE/config/openrage/gtav.keys`), `%APPDATA%\openrage\gtav.keys` (Windows) or
  `~/Library/Application Support/openrage/gtav.keys` (macOS),
  and the game folder is remembered. To add or switch games later: **File → Switch game…**

> [!WARNING]
> **Never share the key cache.** It contains keys taken from your copy of the game.

### GTA IV

Choose the GTA IV folder in the same setup dialog; the key is taken from your `GTAIV.exe` in under a second.
More on the [GTA IV page](@/gta-iv.md).

### Red Dead Redemption 2

RDR2's keys come from your running game and are set up once on the command line. The rest happens in the window.
See [Red Dead Redemption 2](@/rdr2.md#setup).

### GTA VI

GTA VI can be explored, not changed. Choose its folder in the same dialog; see [GTA VI](@/gta-vi.md#setup).

## Finding your way around

The first time you open a part of the program, a short **tour** explains it. You can skip it, and start it again under
**Help → Tour of this view**. The interface is available in English, German and Spanish
(**Settings → Appearance → Language**).

On the left you switch between the areas: the **Explorer** with the game's files, **ModHub** for everything about mods,
the **World map** and, for GTA V, the **asset explorer** with pictures of vehicles, weapons, peds and props. More in
[Explorer and search](@/guide.md).

## Coming from OpenIV

Nothing to migrate: OpenRAGE works with what you already have.

- **Your `mods` folder stays as it is.** OpenRAGE reads it the way OpenIV.asi does, marks modded files, and writes
  its own edits there too. **Mods → Preview with mods** shows the game as it looks with your mods.
- **`.oiv` packages install as in OpenIV** (format 2.x), but you see every change before it is written, and you can
  uninstall a package later from **History**. You can also [make packages](@/modding.md#creating-a-package) yourself.
- **Same output:** DDS textures, WAV audio and `.oxt` game text match OpenIV's exports.
- **Same safety:** OpenRAGE starts read-only; **Read-only → Editing** unlocks changes, like OpenIV's edit mode.
- **Your favourites come along:** Favourites → *Import from OpenIV…* reads OpenIV's `Favorites.xml`
  ([more](@/guide.md#favourites)).
- **openFormats:** models, textures and sounds export to OpenIV's text formats (`.odr`, `.otd`, `.oac`, …).
- **New:** undo for changes in archives, search across the whole game, pictures of vehicles, weapons, peds and props,
  Linux, GTA V Enhanced and RDR2.
- **Model import is a preview:** OBJ models replace GTA V Enhanced props and vehicle bodies
  ([how](@/modding.md#models-preview)). For other kinds of models keep OpenIV; both tools share the same `mods` folder.

## Next steps

| I want to … | Read |
|---|---|
| find my way around and search the game | [Explorer and search](@/guide.md) |
| see what each file format shows | [Viewing files](@/viewers.md) |
| change files, install or make `.oiv` packages | [Modding](@/modding.md) |
| use a terminal or scripts | [Command line](@/cli.md) |
| build OpenRAGE myself | [Build from source](@/development.md#build-from-source) |

Found a bug or missing a format? [Open an issue](https://github.com/Two-Play/openrage/issues).
