+++
title = "Viewing files"
description = "What OpenRAGE shows for each GTA V format: textures, models, animations, audio, metadata as XML, maps, cutscenes, collisions, paths, particles, scripts, Scaleform movies, videos, pictures and game text."

[extra]
docs = true
lead = "Format by format: what you see, what you can export, and what is not there yet."
toc = true
+++

This page describes [GTA V](@/gta-v.md). [GTA VI](@/gta-vi.md), [GTA IV](@/gta-iv.md) and [Red Dead Redemption 2](@/rdr2.md) have their own pages.
Changing files is described in [Modding](@/modding.md).

## Textures

Double-click a texture dictionary (`.ytd`) to open the texture window. The loose `.dds` files and the textures of particle
dictionaries (`.ypt`) are shown too.

{{ <shot image="textures.png" alt="The texture window with the textures of a car: the list on the left, the picked texture large on the right" /> }}

### The texture window

- The list on the left has every texture with its size, format and mip levels, and a search field. The arrow keys go through
  it.
- **View** shows one texture large or all side by side. *Original size* and *Alpha background* change how it is drawn.
- **Export all textures** and **Export selected** save them *as DDS* or *as PNG*.
- **Show in the file list** lists the textures in the main window, where you can
  [replace, add and remove](@/modding.md#textures) them.

### Export

- **DDS** keeps the game's own format and all mip levels, written like OpenIV and CodeWalker do (DX10 headers for BC7 and
  other modern formats).
- **PNG** is an ordinary picture of the largest level.
- **Export to openFormats…** (right-click a `.ytd`) writes OpenIV's `.otd` with a `.dds` and `.otx` per texture.

The entries are in the right-click menu of every texture and dictionary, for several files at once too
([Extracting and exporting](@/guide.md#extracting-and-exporting)).

### Supported layouts

| Game version | Resource version | Formats |
|---|---|---|
| GTA V Legacy | 13 | Direct3D 9 formats (DXT1/3/5, …) |
| GTA V Enhanced | 5 | DXGI formats, including BC7 |

Replacing, adding and removing textures, also those inside models: see [Modding](@/modding.md#textures).

## Models

Drawables (`.ydr`), fragments such as vehicles (`.yft`) and drawable dictionaries (`.ydd`) show in 3D: drag to
rotate, scroll to zoom.

### Complete models

- **Vehicles** come with their wheels on every wheel bone, in the first colours the game gives them, and with their
  liveries. Both can be [changed](#colours-and-liveries).
- **Vehicle mods** (tuning parts: bonnets, bumpers, spoilers, …) from the vehicle's `<name>_mods.rpf` archives are
  listed under **Parts** as *Mods: bonnet*, *Mods: spoiler* …, hidden at first, each on the bone the game's
  `carcols` files put it on. Showing one does not hide the original part it replaces; hide that yourself. The parts
  also open on their own (`sultan_hood_1.yft`).
- **Peds** are put together from their components (head, hair, upper body, legs, accessories), the first variant of each.
- **Textures** come from the model itself, the `.ytd` next to it (`adder.ytd`, `adder+hi.ytd`) and the dictionaries the
  game's data names for it, such as `vehshare.ytd` for vehicles. The viewer's **Textures** tab lists them.

### The viewer window

Double-click a model to open it in the viewer. It is drawn by the graphics card (Vulkan, DirectX 12, Metal or OpenGL), or
slowly by the processor when there is none; a notice says so. **F1** shows all keys on a help page in the window.

{{ <shot image="model-viewer.png" alt="A sports car in the 3D viewer, with the switches for what is shown and the panel with its colours and materials" /> }}

| Keys | What they do |
|---|---|
| Drag · mouse wheel | Turn the camera around the model · zoom (flying: look around · set the speed) |
| W S · A D · Q E | Forward and back · left and right · down and up |
| NumPad 8 2 · 4 6 | Camera up and down · left and right |
| Shift · Ctrl (held) | Faster · slower |
| R or double-click | Back to the first view |
| **C** (or F) | Orbiting or flying camera |
| **F2** (or I) | Show or hide the panel |
| H (held) | Hides the buttons on the picture |
| Esc | Closes the help, then the window |

**Show** switches what is drawn; each entry has a key:

| Entry | Key | Shows |
|---|---|---|
| **Geometry** | G | the shaded model (off: only edges, points, bounds or skeleton) |
| **Edges** | T | the edges of the faces over the model |
| **Points** | P | the vertices as points |
| **Bounds** | B | the collision model, from a `.ybn`/`.wbn` of the same name or the one inside a GTA V `.ydr`/`.yft` |
| **Skeleton** | K | the bones in their rest pose |
| **Fly camera** | C | the flying camera |
| **Less detail** | L | the next level of detail (GTA V) |

The bar at the bottom of the picture sets the **shading** and the **background**; both are kept for the next model:

| Shading | Good for |
|---|---|
| **Standard**, **Studio** | looking at the model, lit plainly or like a photo studio |
| **Unlit** | the textures alone |
| **Clay**, **Normals**, **UV** | checking the shape, the surface directions and how textures lie on it |

The box in the corner counts polygons, materials and bones, and the axes at the bottom right show which way is up (Z).
The buttons at the top show the grid, reset the view, and open the help, the export and the panel. Right-click
the picture to look from the front, the side or above.

### The panel

**Details (F2)** shows and hides the panel beside the picture; OpenRAGE remembers the choice. Tabs with nothing to show
are left out.

| Tab | What it does |
|---|---|
| **Details** | Type, size, version, parts shown, meshes, vertices, triangles and how many shaders have textures |
| **Parts** | Show or hide groups (body, wheels, ped components and their variants) or single parts; RDR2 outfits |
| **Materials** | Colours and liveries of vehicles; every shader with a readable name, to hide it or give it a colour |
| **Textures** | The textures the model uses and where they come from; those that were not found are counted |
| **Animation** | Play clips: those the game links to the model, or any other you search for |

Under **Materials**, **+ Add texture** puts the textures of a `.ytd` or `.dds` on the shown model, for models whose
textures are elsewhere; they are listed under **Added textures** and can be removed one by one.

### Colours and liveries

For GTA V vehicles, the **Materials** tab has two lists:

- **Colours:** the colour combinations the game uses for this vehicle, each with its body, second and rim colour. Pick one,
  or click the colour of a single material to paint it yourself.
- **Livery:** for vehicles with two or more liveries, such as `ambulance` or `police3`.

They only change what the viewer shows and exports, not the game.

### Export

**Export…** opens a window with two choices:

- **3D model:** a binary glTF 2.0 file (`.glb`) with one node per shown part. Blender and most other 3D tools open it
  directly. You choose whether hidden parts, the skeleton, the textures, the material colours and the collision model (as
  a second file) go along.
- **Picture of the view:** a PNG as shown, or in 1920 × 1080, 2560 × 1440 or 3840 × 2160, transparent around the model.

Right-click a model in the file list → **Export to glTF…** exports it without opening the viewer. For several models at
once, see [Extracting and exporting](@/guide.md#extracting-and-exporting).

- Vehicle wheels carry the body's tyre material; interior textures come from the shared interior dictionaries.
- The games' vertex colours are not a surface colour (baked light and masks), so they are stored as the custom
  attribute `_RAGE_COLOR` instead of `COLOR_0`, which viewers would multiply into the texture.
- Surfaces the game draws at run time (dials, screens) have no texture.

**Export to openFormats…** (right-click a `.ydr`, `.yft`, `.ydd` or `.ytd`) writes OpenIV's text formats: `.odr`
(drawable), `.oft` (fragment), `.odd` (drawable dictionary) or `.otd` (texture dictionary), with the meshes (`.mesh`),
the skeleton (`.skel`) and the textures (`.otx` with a `.dds` each) in a folder named after the file. Every shader with
its parameters, every detail level, every geometry with all its vertex data (positions, bone weights, colours, all
texture coordinates, tangents) is in there, readable and editable as text, and the files go back into the game with
**Import openFormats…** (see [Modding](@/modding.md#openformats-openiv)).

## Animations

Clip dictionaries (`.ycd`) show what they animate (peds, vehicles, objects) and a list of fitting models, ranked by the
bones they share with the clips. Click one, or double-click the file, to open it in the viewer with the animation playing.

{{ <shot image="ped-animation.png" alt="A pedestrian in the 3D viewer playing a walking animation, with the list of clips in the panel" /> }}

The viewer's **Animation** tab lists the animations that the game's own data links to a model, each with where the link
comes from:

- **Peds:** their clip dictionary and their sets for moving, strafing, gestures and injuries; the default one is opened.
- **Vehicles:** the roof of convertibles. Doors and wheels are moved by the game itself, so other vehicles have no clip.
- **Props:** the clip dictionary of their archetype, for example a windmill's.

For anything else, search for a dictionary such as `move_m@generic`. Red Dead Redemption 2's peds and animals have such links
too, though some point to files OpenRAGE does not find yet. For GTA IV and GTA VI these links are not read.

## Audio

Double-click an audio container (`.awc`) to open the audio player. Effects and dialogue list their sounds; music and radio
are one multi-channel stream.

{{ <shot image="audio-player.png" alt="The audio player with the list of sounds in a container and the controls for playing them" /> }}

### Play and save

- **Space** plays and pauses, the arrow keys go to the previous and next sound, and a click on the bar jumps.
  The preview beside the file list shows a sound's waveform; click into it to jump there.
- **Options** sets whether playing starts when a file is opened, whether the next sound follows, and whether the hash of the
  names is shown.
- **Export → Export all as WAV…** or *Export the selected track as WAV…* writes 16-bit `.wav` files, like OpenIV. In the
  file list, right-click → **Export to WAV…** does it without opening the player, and **Export to openFormats…** writes
  OpenIV's `.oac` (GTA V, not for streams).
- **Edit** replaces, adds and deletes sounds in GTA V: see [Sounds](@/modding.md#sounds-gta-v).

### Audio data (`.rel`)

GTA V's audio configuration files (`x64/audio/audio_rel.rpf/config`, also in DLC archives) say what the sound engine
does with the recordings: sound definitions (`sounds.dat54.rel`), game data such as vehicles and weapons
(`game.dat151.rel`), speech, curves, categories, the dynamic mixer and synthesizers.

- Selecting one shows what kind of file it is, how many entries and wave packs it has and its most frequent entry types.
- The preview lists the entries (name, or `hash_XXXXXXXX` where only the hash is stored, type and size) with a search
  field. The search also finds an entry by its real name: `adder` finds the car's settings in `game.dat151.rel`.
- A picked entry shows its decoded fields. Types that are not decoded yet show the references the file marks in them
  and their bytes.

Read-only. Decoded in full are the common sound types of `dat54` (simple, wrapper, looping, sequential, multitrack,
streaming, randomized and switch sounds, sound sets and lists) and the plain list types of `dat151`.

### Supported

PCM and IMA ADPCM (GTA V Legacy), MPEG audio (GTA V Enhanced), single sounds and multi-channel streams, and Rockstar's
audio encryption. The audio key comes from the key blob used during setup.

## Metadata (XML)

{{ <shot image="xml-view.png" alt="A map placement file in the metadata window: its structure as a tree and the values beside it" /> }}

Map placements (`.ymap`), archetypes (`.ytyp`), `.ymt`, manifests (`.ymf`), cutscenes (`.cut`) and `.pso` files show
as XML, formatted like CodeWalker's export. Double-click (or **Show as XML**) opens a window with two views.
Files that are XML text already (`handling.meta`, `vehicles.meta`, `.xml`, …) open in the same window.

### Structure

The file as a tree — entities, archetypes, cutscene objects — labelled with type and name
(`CEntityDef #3 · dt1_tc_ufocore`, `CHandlingData #2 · ADDER`). The selected node's values show as a table with readable names
(`fTotalDuration` → *Total duration*). A filter finds names and values anywhere in the file, also a name where only
its hash is written.

- **Summary:** under the header, what the file is and its key figures: for a map file the entities by detail level,
  interiors and extents; for an archetype file the archetypes and the dictionaries they use; for vehicle, ped, handling
  and weapon lists the entries and their names.
- **Explained values:** a hash shows its name where it is known, numeric flags list their set bits, and fields with a
  known unit say so (`lodDist` in metres, positions as x, y, z).
- **Links:** a value that names another file (a model, a texture, clip or physics dictionary, a map or archetype file)
  has *Open*: the model opens in the viewer, the dictionary in the main window, the map in 3D. The context menu also
  has *Go to its folder* and *Search for this name*.
- **Lists as tables:** a list of structures of one type offers *Show as table*, with a column per field, sorting by a
  click on a header and a filter.

### XML

The XML with syntax colours and line numbers. **Open as text** shows converted XML in the text editor for copying;
for XML text files the button reads **Edit as text** and opens the file itself for editing. **Export to XML…** saves
`name.ymap.xml`.

### Names and encodings

- All three binary encodings are read: RSC meta resources, PSO and RBF.
- Hashes show as names where the name is known; unknown ones as `hash_XXXXXXXX`.
- Saving XML back into the game files will come later.

## Maps

**World map** on the left (or **Tools → Map of the game (3D)…**) shows the world around the camera for GTA V, GTA IV, Red Dead
Redemption 2 and GTA VI: fly through it and the surroundings load as you go, the ground first, then the nearest objects. GTA VI also
shows its far areas from the start.

{{ <shot image="world-map.webp" alt="The hills of Los Santos in the map window, with the View panel for shading, time of day and water" /> }}

> [!NOTE]
> The map view is a beta: parts can be missing, overlap or look different from the game. There are no shadows.

**F** switches between turning around the map and flying. While flying, W A S D move, Q and E go down and up, Shift is
faster, dragging looks around and the mouse wheel sets the speed.

**View** at the top shows the panel beside the picture, with:

- **Shading:** *Standard*, *Realistic* (sun glints and reflections of the sky), or *Unlit*, *Clay*, *Normals* and *UV* to
  check surfaces;
- **Time of day** and brightness, **Water**, and the **Camera** with its field of view and how far objects are drawn in
  detail;
- **Levels of detail:** as in the game, only close or only distant models, or every model coloured by its level;
- **Load as well** (GTA V and RDR2): parts of the world that are not loaded at first:
  - *Interiors*, as a group that folds out: the base game's, then each DLC pack's;
  - GTA V's *North Yankton*, *Cayo Perico* and *aircraft carrier*, each on its own. Switching one on flies there,
    switching it off flies back to the main map.

The models of the map keep only the textures they show, at a limited size, so even a dense city stays within a few
gigabytes of memory. The first time a game's map is opened (and once after an update of OpenRAGE that changes it),
OpenRAGE reads the map files and keeps what it learned in its cache; that takes a few minutes.

A map placement file (`.ymap`) opens in the metadata window with **Show in 3D**: every object the file places, with its
model and textures, interiors included.

- The detailed objects of an area are in its `…_strm_N.ymap` files; the others hold distant stand-ins.
- The **Objects** tab names every model with how often it is placed, to show or hide it.
- **Export…** writes the objects as one `.glb` scene, or a PNG of the view.

## Cutscenes

A cutscene (`.cut`) opens in the metadata window with a **Cutscene** tab: its length and its cast — people, vehicles,
props, the camera, lights and audio.

### Play the whole scene

**Play whole cutscene** shows every actor with its animation, where the cutscene puts it:

- through the cutscene camera, with its field of view, or with a free camera (drag or scroll);
- with play, pause and scrubbing;
- with the map around it — buildings, interiors and props in reach — lit by the cutscene's lights.

**Play animation** opens a single actor in the viewer instead.

### Not shown

Particle effects (smoke, sparks) and decals (dirt and stains). Without a GPU the scene is drawn in software, smaller
and without lights.

## Collisions, paths and nav meshes

| Files | What you see |
|---|---|
| Collisions (`.ybn`) | Meshes, spheres, capsules, boxes and cylinders, coloured by material (CONCRETE, METAL, GRASS, …) |
| Path nodes (`.ynd`) | The road (blue) and footpath (orange) network of a map area |
| Recordings (`.yvr`, `.ywr`) | Routes cars drive and people walk in missions, with start and end |
| Nav meshes (`.ynv`) | Where peds can walk, coloured by ground, pavement, road, water, interiors, tracks, slopes |

{{ <shot image="nav-mesh.png" alt="A nav mesh shown in 3D, coloured by kind of ground, with the list of kinds beside it" /> }}

All open in the viewer. The **Materials** tab hides or recolours each kind; collisions export to glTF.

## Particles

Particle dictionaries (`.ypt`) list their effects (such as `bul_gravel_heli`), emitters and particle rules. Their
models — debris, shells, bottles — show side by side; double-click the file to browse its textures, or export them with
right-click → **Export to PNG…** or **Export to DDS…**. Red Dead Redemption 2's dictionaries show the names of their
effects and rules, not yet their textures and models.

## Scripts

Compiled scripts (`.ysc`) show their size, functions, natives and strings. Double-click opens the disassembly: one
instruction per line, functions, labels at jump targets, text next to every `STRING` and the hash of every native call.

Native names appear once you load a list in the NativeDB format (`natives.json`): **Help → Load native names…**.
OpenRAGE ships none.

## Scaleform movies and videos

- **Scaleform movies** (`.gfx`, menus and HUD) show their size, frame rate, exported symbols and images.
  **Export to SWF…** turns one into a Flash file for tools such as JPEXS or Ruffle.
- **Bink videos** (`.bik`) show size, frame rate, length and audio tracks, and with FFmpeg installed a frame from the
  middle. Double-click plays the video in your video player (VLC, mpv, …).

## Pictures and programs

- **Picture files** (`.png`, `.jpg`, `.bmp`, `.gif`, `.tga`, `.webp`, `.ico`), in the game folder or inside archives,
  show their picture with format and size, and open in the large view. A loose `.dds` file is read as a texture.
- **Windows programs** (`.exe`) show their own icon, in the preview, in the file list and in the icon views.

## Text tables

- **Game text** (`.gxt2`) opens in the text editor in OpenIV's `.oxt` form: one `0xHASH = text` line per string.
- **Audio name tables** (`.nametable`) show one name per line; `.ugc` files open as JSON.
- **Export to text…** writes `.oxt` or `.txt`. Saving back is described in [Modding](@/modding.md#text-files-and-game-text).
