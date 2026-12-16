+++
title = "GTA V"
description = "GTA V Legacy and Enhanced in OpenRAGE: setup, what works per edition, archives, textures, models, audio, metadata, maps, cutscenes, asset explorer, editing, .oiv packages, DLC packs and ASI mods."

[extra]
docs = true
lead = "Legacy (`GTA5.exe`) and Enhanced (`GTA5_Enhanced.exe`) on Steam and other stores. GTA V is the game OpenRAGE supports best: most of this documentation is about it. Changes go into OpenIV's `mods` folder and can be undone."
toc = true
+++

## Setup

On first start, choose the game folder in the setup dialog and click **Open**; for GTA V Legacy that is
usually all. GTA V Enhanced and some Legacy updates also need CodeWalker's key blob (`magic.dat`), which the dialog can
download for you. Step by step: [Getting started](@/getting-started.md#gta-v).

On the command line:

```
# Legacy
openrage --game "/path/to/Grand Theft Auto V" keys
# Enhanced: also downloads CodeWalker's magic.dat
openrage --game "/path/to/GTA V Enhanced" keys --download-magic

openrage ls x64a.rpf/data
```

## Legacy and Enhanced

Both editions use RPF7 archives and the same `mods` folder. Where they differ:

| | GTA V Legacy | GTA V Enhanced |
|---|---|---|
| Executable | `GTA5.exe` | `GTA5_Enhanced.exe` |
| Keys | from the executable; some updates also need `magic.dat` | from the executable and `magic.dat` |
| Textures | Direct3D 9 formats (DXT1/3/5, …), resource version 13 | DXGI formats incl. BC7, resource version 5 |
| Audio | PCM and IMA ADPCM | MPEG audio |
| ASI loader | `dinput8.dll` | `xinput1_4.dll` (Script Hook V for Enhanced) |
| Model import (OBJ) | not yet | preview |

## Asset explorer

Vehicles, weapons, peds and props have pages of their own, with a picture of each, search and filters. Open an asset to
see it in 3D in its colours and liveries, or jump to its file. So far this is available for GTA V only. See
[Asset explorer](@/guide.md#asset-explorer).

## At a glance

| What | Files | Status | More |
|---|---|---|---|
| Archives | `.rpf` (RPF7), nested ones too | browse, extract and change | [Explorer](@/guide.md), [Editing archives](@/modding.md#editing-archives) |
| Search | names, hashes, full text | the whole game in milliseconds | [Search](@/guide.md#search) |
| Textures | `.ytd`, inside models | view, export DDS/PNG/openFormats; replace, add and remove | [Textures](@/viewers.md#textures) |
| Models | `.ydr`, `.yft`, `.ydd` | view complete vehicles and peds with colours and liveries, export glTF and openFormats; OBJ import (Enhanced, preview) | [Models](@/viewers.md#models), [Modding](@/modding.md#models-preview) |
| Animations | `.ycd` | play on peds, vehicles and props | [Animations](@/viewers.md#animations) |
| Audio | `.awc` | play, export WAV and openFormats; replace, add and delete sounds (not streamed audio) | [Audio](@/viewers.md#audio), [Sounds](@/modding.md#sounds-gta-v) |
| Audio data | `.rel` | entries with their type; common sound types decoded | [Audio data](@/viewers.md#audio-data-rel) |
| Metadata | `.ymap`, `.ytyp`, `.ymt`, `.ymf`, `.pso`, `.meta` | view as XML; PSO edits in `.oiv` packages | [Metadata](@/viewers.md#metadata-xml) |
| Maps | `.ymap`, the whole world | objects in 3D, export glTF; fly through the map of the game | [Maps](@/viewers.md#maps) |
| Cutscenes | `.cut` | play the whole scene through the cutscene camera | [Cutscenes](@/viewers.md#cutscenes) |
| Collisions, paths, nav meshes | `.ybn`, `.ynd`, `.yvr`, `.ywr`, `.ynv` | view in 3D; collisions export glTF and import from OBJ (Enhanced) | [Collisions](@/viewers.md#collisions-paths-and-nav-meshes) |
| Particles | `.ypt` | effects, emitters, models and textures | [Particles](@/viewers.md#particles) |
| Scripts | `.ysc` | read the disassembly | [Scripts](@/viewers.md#scripts) |
| Scaleform and videos | `.gfx`, `.bik` | details, SWF export, play in your video player | [Scaleform movies and videos](@/viewers.md#scaleform-movies-and-videos) |
| Game text | `.gxt2`, `.nametable` | view and edit as text, lossless | [Text tables](@/viewers.md#text-tables) |

## Modding

- **Edit mode:** OpenRAGE starts read-only; **Read-only → Editing** unlocks changes. Changed archives are copied to
  `mods` once and then edited in place, so your game files stay untouched unless you
  [choose otherwise](@/modding.md#writing-into-the-game-files). See [Modding](@/modding.md#edit-mode).
- **OpenIV packages:** `.oiv` packages of format 2.x install with a preview of every change and can be uninstalled
  from **History**. See [OpenIV packages](@/modding.md#openiv-packages-oiv).
- **Make your own:** turn your changes into an `.oiv` package, or add a car without replacing one with a DLC pack. See
  [Creating a package](@/modding.md#creating-a-package) and [DLC packs](@/modding.md#dlc-packs-gta-v).
- **ASI mods:** **Mods → ASI mods…** shows the loader, Script Hook V and every `.asi`, switches them on and off, and
  on Linux lets Proton load the loader. See [ASI mods](@/modding.md#asi-mods-gta-v).
- **Undo:** changes in archives and the `mods` folder can be undone, step by step. See [Undo and history](@/modding.md#undo-and-history).

> [!WARNING]
> Mods are for story mode only. GTA Online bans modified games.

## Tested on the whole game

Every format is checked against every file of GTA V, with `openrage verify` (see
[Verifying against the whole game](@/cli.md#verifying-against-the-whole-game)): every archive entry, texture, model,
sound, clip, metadata file, text table, particle dictionary, collision, path file, script, Scaleform movie and video.
Writers are checked by writing every file of the game anew and reading it back.
