+++
title = "Modding"
description = "Change the game safely with OpenRAGE: edit mode, editing archives, textures, sounds and game text, new archives, undo and history, installing and creating .oiv packages, DLC packs and OpenIV's mods folder."

[extra]
docs = true
lead = "Changes to the game's archives go to OpenIV's `mods` folder (RDR2: the replace folder of Lenny's Mod Loader) unless you choose otherwise, and they can be undone."
toc = true
+++

**ModHub** on the left of the window, or the **Mods** menu, has everything on this page in one place.

| I want to … | Read |
|---|---|
| install a mod that came as an `.oiv` file | [OpenIV packages](#openiv-packages-oiv) |
| install a script mod (`.asi`) | [ASI mods](#asi-mods-gta-v) |
| change a texture, sound, model or text myself | [Edit mode](#edit-mode), then the section about it |
| add a car without replacing one | [DLC packs](#dlc-packs-gta-v) |
| share what I changed | [Creating a package](#creating-a-package) |
| take something back | [Undo and history](#undo-and-history) |

> [!WARNING]
> Mods are for story mode only. Rockstar can ban accounts that join GTA Online with changed game files.

## Edit mode

> [!NOTE]
> **Red Dead Redemption 2** works the same way, but changes go into `lml/replace`, the replace folder of
> [Lenny's Mod Loader](https://www.rdr2mods.com/downloads/rdr2/tools/76-lennys-mod-loader-rdr/): changed files
> loose, changed nested archives as copies. See [Changing files](@/rdr2.md#changing-files) for what LML allows.

OpenRAGE starts read-only, like OpenIV.

- **Read-only → Editing** in the toolbar (or Edit → Unlock editing…) unlocks changes, once per session. While it is
  locked, the edit buttons ask to unlock it first.
- The bar above the list says whether you look at an original game archive or at its copy in `mods`.
- Changing an original archive copies it to `mods` first; a window shows how far the copy is. The archive of the game stays
  untouched, unless you choose [*Copy here* inside an original archive](#dropping-files) or to
  [write into the game files](#writing-into-the-game-files).
- Files that lie loose in the game folder, outside archives, are changed directly.

### Writing into the game files

Instead of the `mods` folder, changes can go straight into the game's own files. This works for every game except GTA VI,
which is read-only. Turn it on under *Advanced options* when you unlock editing, or in **Settings → Behaviour → Mods**;
it is kept per game. The toolbar then says *Editing game files*.

A copy of each original is kept once in `mods/.openrage/originals` before its first change (Settings → Behaviour turns the
copy off), and **History → Restore game files** puts the originals back.

> [!WARNING]
> Game updates and file checks in the launcher can undo such changes or break the game. Use the `mods` folder unless you
> have a reason not to, and never play online with changed game files.

## Editing archives

Inside an archive:

- **Import…**, or drop files onto the list (see below)
- **Replace…**, **Rename…** (F2), **New folder…** and **Delete**; *Delete* also takes several marked files and folders at
  once, as one step in the history

In folders on disk (the game folder, the `mods` folder) the same commands work on the files there. Instead of deleting,
OpenRAGE **moves files to the trash**: it asks first, and warns when original game files are among them. Renaming, new folders
and the trash on disk are not in the history; restore from the system's trash.

### Dropping files

Dropping files or folders from your file manager onto the list asks where they go:

| Choice | What happens |
|---|---|
| **Copy to the mods folder** | the files go to the same place below `mods` (inside an archive: into its copy there, made on the first change) |
| **Copy here** | the files go exactly where you dropped them: into the game folder, or into the archive you are looking at |

*Copy here* inside one of the game's own archives changes that archive in place. A copy of the original is kept once
in `mods/.openrage/originals` (it can be as large as the archive; Settings → Behaviour turns the copy off), and Undo
takes the change back either way. If `mods` already holds a copy of the archive, the game loads that copy, so the
change goes there.

> [!WARNING]
> A changed original archive is loaded by GTA V only with a mod loader (as for the `mods` folder), is undone by the
> launcher's file verification, and is a risk in GTA Online. Use the `mods` folder unless you have a reason not to.

Several dropped files are one step in the history: one Undo takes them all out. On Linux with Wayland, see
[dropping files on Linux](@/guide.md#dropping-files-on-linux).

### Duplicate to the mods folder

Right-click a game file, folder or archive → **Duplicate to mods folder** copies it to the same path below `mods`, ready
to be changed there.

### Fast, even for large archives

The archive is copied to `mods` once and then edited **in place**: new data is appended and only the table of contents
is rewritten. A change to a 2 GB archive takes milliseconds. Changes inside nested archives rebuild just that nested
archive.

### New archives

For GTA V, **File → New archive…** makes an empty `.rpf`, and **File → Pack folder into archive…** one with the content of a
folder: subfolders become folders, and subfolders named `*.rpf` become archives inside it. In the GTA V folder the new
archive goes to the same place below `mods` and can be undone; anywhere else it is an ordinary file. Archives for the other
games cannot be created yet.

## Textures

Right-click a texture dictionary → **Show the contents in the file list**. There **Replace…**, **Add…** and **Remove**
change textures:

- A DDS of the same format, size and mip count only overwrites the pixels.
- Anything else rebuilds the dictionary from its original structures.
- Archives are streamed while they are rewritten, so even multi-gigabyte archives need little memory.

### Textures inside models

Many models (`.ydr`, `.yft`, `.ydd`) carry textures of their own; about 60,000 in GTA V Enhanced. Selecting one shows
a **Textures (N)** button that opens them as a list, changed like a dictionary:

- A replacement whose pixel data is the same size or smaller (the original's resolution and format, or less) is
  written where the old texture was. This always works.
- Anything that needs more room — a larger texture, an added one — goes into memory pages added at the end of the
  model; nothing that is already there moves. A model can only grow by pages no larger than its smallest one, so a
  much larger texture may not fit. OpenRAGE then says how much room there is.
- Shaders find textures by name, so replacing, adding and removing need no other change. A `.ydd` has a list per
  drawable: a replacement or removal applies to every list with that name; new textures can only be added to models
  with one list.

```
openrage textures x64b.rpf/levels/gta5/generic/icons.rpf/prop_mk_bike_logo_1.ydr                       # list
openrage textures …/prop_mk_bike_logo_1.ydr --set prop_bike_logo_1prop_bike_1_a=logo.dds                 # replace
openrage verify --textures --rebuild           # also edits every model's textures in memory and reads them back
```

**Checked** on GTA V Enhanced: in each of 60,257 models with textures, a texture written over itself leaves the file
byte for byte, and a texture four times as large (fitting in 10,170 models) and an added one read back with every
other texture, mesh, shader and bone unchanged. GTA V Legacy uses the same structures and is covered by tests only.

## Sounds (GTA V)

Sounds in an audio container (`.awc`) can be replaced, added and deleted. Take WAV files, or an `.oac` with its folder of
WAVs, as OpenIV's *Export to openFormats* writes it.

1. Unlock editing.
2. Double-click the `.awc`. In the audio player, pick a sound and use **Edit → Replace the selected track…**,
   **Import…** or **Delete the selected track** (also with a right-click).
3. A window lists each sound with its old and new length, sample rate and codec, before anything is written.

You can also drop the files onto the `.awc` in the file list, or use **Replace…** on it.

- **Which sound a WAV goes to:** the one it is named after (its name or its number, as in OpenRAGE's and OpenIV's
  exports), otherwise the selected one. *Import…* adds a WAV with a new name as a new sound. The game only plays sounds
  that its audio data (`.rel`) names, and OpenRAGE cannot change that yet.
- **Delete:** at least one sound has to stay.
- WAVs must be **mono** (one channel), with 8, 16, 24 or 32 bit. The sound is stored as PCM or ADPCM.
- **Export to openFormats…** on an `.awc` writes the `.oac` with its WAVs, to edit and bring back.

**Not possible yet:** streamed audio (music, radio, cutscenes), and the sounds of Red Dead Redemption 2 and GTA VI. They can
be played and saved.

**Checked:** two containers exported by OpenIV were imported back over the originals: one came out byte for byte the same in
its sounds, the other with the same order, loops and animations but newly compressed sound. **Not checked in the game.**

## Models (preview)

A drawable (`.ydr`), a vehicle with its wheels or one of its mod parts (`.yft`) and the drawables of a dictionary
(`.ydd`: peds, clothing) of GTA V Enhanced can get new geometry and textures from a Wavefront OBJ file:

- **In the explorer:** turn on the *OBJ tools* plugin (it comes with OpenRAGE, **Settings → Plugins**), unlock
  editing, right-click the `.ydr`, `.yft` or `.ydd` → **Replace with OBJ…** and choose the OBJ together with its
  `.mtl` and PNG textures. The change goes into the `mods` folder and is one entry in **History**. *OBJ tools* also exports models as
  OBJ with their textures, so you can export, edit (e.g. in Blender) and bring them back.
- **From the command line:** `openrage replace-model x64i.rpf/levels/gta5/props/…/prop_x.ydr model.obj --mods`
  (it finds the `.mtl` and textures next to the OBJ), or `openrage plugin run obj-tools replace <path>.ydr --pick
  model.obj --pick model.mtl --pick texture.png …`.

How it works:

- **Shaders:** every OBJ material gets its own copy of one of the drawable's shaders. A material named after a
  shader's texture (as *OBJ tools* exports them, e.g. `vehicle_badges_adder_badges`) goes on that shader, others go
  on the shaders in order; `--shader N` uses shader N for all. The copies keep the original shader's settings and the
  vertex layout it expects.
- **Textures:** a material's `map_Kd` (PNG) is embedded in the drawable and bound to its copy's colour slot, with all
  mip levels; a material with only a colour (`Kd`) gets a small texture of that colour; without either it keeps the
  original texture, as does a shader without a colour slot (vehicle paint, licence plates). Models without embedded
  textures borrow the texture structure of another model or texture dictionary of the game.
  Textures are block compressed like the game's own (BC1, or BC3 when they have transparency), with mip levels;
  a 512×512 texture takes about 170 KB instead of 1.4 MB. Sizes that are not multiples of 4 stay uncompressed.
  `--no-textures` keeps the original textures; in the explorer, pick only the PNGs you changed.
- **Detail levels:** `--lod near.obj --lod far.obj` (up to three) add further levels; plugins mark them with parts
  named `…_lod1`, `…_lod2`, `…_lod3`. Distances come from the original's levels where it has them, otherwise 50 m
  doubling per level; the last level is seen as far as the original's furthest.
- OBJ is converted from Y-up to the game's Z-up; missing normals are computed, tangents always. Meshes over 65,535
  vertices are split. `--mods` puts the result into the `mods` folder in place of the original (undo with **Undo** /
  `openrage undo`), `--out` writes the file elsewhere.
- **Collisions:** `--collision col.obj` builds a drawable's (`.ydr`) collision from an OBJ model instead of keeping
  the original, and `replace-model …/x.ybn col.obj` replaces a collision file's. Every triangle goes into one
  triangle mesh with a bounding volume hierarchy, built the way the game's own are (up to 32,767 triangles; vertices on a grid of 1/65,534 of the collision's size,
  under a centimetre for a 600 m map collision). An OBJ
  material named after a collision material of the game's `materials.dat` (`CONCRETE`, `WOOD_HIGH_DENSITY`, …, any
  case) gets it; others get the original collision's first material. The new collision replaces all parts of the
  original (also its boxes and spheres); it keeps its flags. Vehicles and other fragments (`.yft`) keep their
  collision: theirs is split over the physics parts with their masses and joints.
  `openrage verify --collisions --rebuild` writes every collision of the game anew from its own triangles and checks
  the result, and first checks the game's own hierarchies against how OpenRAGE reads them.
- Not yet: GTA V Legacy. The written drawables, vehicles with their
  wheels and dictionaries read back identically in OpenRAGE (`openrage verify --models --rebuild` rewrites every
  `.ydr`, `.yft` with its wheel models and every drawable of every `.ydd` of the game, with all bone weights, also with
  shader copies and embedded textures); please report how they behave in the game.

### openFormats (OpenIV)

OpenIV's text formats go both ways: export a model or texture dictionary, edit the text files or textures (in a text
editor, a script or a tool that reads openFormats), and import them back.

- **In the explorer:** right-click a `.ydr`, `.yft`, `.ydd` or `.ytd` → **Export to openFormats…** and choose a folder.
  To bring the files back, unlock editing, right-click the same file → **Import openFormats…** and pick the `.odr`,
  `.oft` or `.otd`. The change goes into the `mods` folder and is one entry in **History**.
- **From the command line:** `openrage export-openformats x64i.rpf/levels/gta5/props/…/prop_x.ydr -o out/`, then
  `openrage import-openformats x64i.rpf/levels/gta5/props/…/prop_x.ydr out/prop_x.odr --mods` (or `--out new.ydr`).

What an import takes over (GTA V Enhanced models; texture dictionaries of both versions):

- **Meshes and detail levels** of the `.mesh` files: positions, normals, colours, texture coordinates and, for
  vehicles, the bone each vertex moves with. They are written like an OBJ import (above): every geometry keeps a
  shader of the model and its vertex layout; meshes attached to other bones are moved onto the model's.
- **Textures:** changed `.dds` files of a model's own textures replace them (any size and format); a `.otd` onto a
  `.ytd` replaces, adds and removes textures.
- **Kept from the game file:** the shaders (an `.odr` must name the model's shaders; changed parameters are reported
  and not taken over), the skeleton, the physics and the parts of a fragment (wheels), collisions. Unchanged meshes
  stay as they are, so a texture edit changes only the texture. `.odd` files cannot be imported yet.
- The import says what it took over and what it kept (status bar and **History**, or the command's output).

The files follow OpenIV's own exports (a prop exported by OpenRAGE matches OpenIV's `.odr`, `.mesh` and `.skel`
line for line, apart from the last digit of some numbers). Not taken from OpenIV, so possibly different there: the
embedded texture dictionary line of an `.odr`, the `.oft` layout (OpenRAGE writes the main drawable and its parts,
not the physics) and vertex layouts OpenIV's exports have not shown, which OpenRAGE names with their layout
(`N40597755555555996996`) instead of OpenIV's code. Whether OpenIV reads OpenRAGE's exports has not been tested yet.

**Checked** on GTA V Enhanced with `openrage verify --models --openformats`: all 258,595 models and texture
dictionaries of the game (248 GB of text) are written as openFormats and read back unchanged, apart from one texture
stored as a cube map with 32 slices, which DDS cannot hold. 144,907 drawables and fragments are imported back onto
themselves and read back with the same meshes, shaders, bones and textures; 749 more (mostly race track and stunt
props) use shaders for some meshes that no geometry of the model shows the writer how to fill, so they cannot be
written yet.

### Vehicles

A vehicle body is one model on the vehicle's skeleton: every part moves with a bone (doors, bonnet, boot, bumpers).
The import keeps that:

- **Parts by name:** an OBJ object or group (`o`, `g`) named like a bone goes on that bone, e.g. `door_dside_f`,
  `door_pside_f`, `bonnet`, `boot`, `bumper_f`. Blender's `.001` and the numbers *OBJ tools* adds (`bonnet_6`) are
  ignored. Everything else goes on the body (`bodyshell`). `replace-model` lists which part went where.
- **Wheels** are models of their own. A part named after the wheel bone that has the vehicle's wheel model (usually
  `wheel_lf`) replaces that model: it is moved into the bone's space, and the game copies it to every wheel bone
  (turned around on the right). Parts named after the other wheel bones (`wheel_rf`, `wheel_lr` …, which *OBJ tools*
  exports as copies) are left out. A vehicle with a rear wheel model of its own (`wheel_lr`) gets that one replaced
  the same way. The wheel's collision and the radius the game drives it with stay.
- **Export, edit, import:** *OBJ tools* exports a vehicle with one object per bone, so an export can be edited in
  Blender and brought back with every door still opening.
- The skeleton, physics, damage and the vehicle's detail levels stay; every level shows the new body (and wheel).
- **Mod parts** (`sultan_hood_1.yft` in `sultan_mods.rpf`) are fragments of their own, in the space of the bone they
  go on: import onto them like any `.yft`. They have no textures of their own, so the shared vehicle textures
  (`vehshare.ytd`) lend the texture structure.
- `openrage replace-model x64e.rpf/levels/gta5/vehicles.rpf/adder.yft car.obj --mods`.

### Peds and clothing

- **Drawable dictionaries (`.ydd`):** parts named after a drawable (`uppr_000_u`, as *OBJ tools* exports them)
  replace that drawable; the others keep theirs. `--drawable uppr_000_u` (name or index) puts the parts named after
  none on that drawable.
- **Bone weights:** peds and clothing are blended between bones, but OBJ has no place for weights. Every new vertex
  takes the bones and weights of the nearest vertex of the original drawable, so a changed shirt keeps moving with
  the body where it lies close to the original; parts far from any original vertex follow the nearest one and can
  look stiff. Exported and re-imported unchanged, every vertex keeps its weights (a vertex on a seam may take those
  of the other side).
- `openrage replace-model …/a_m_y_hipster_01.ydd ped.obj --mods`.

## Text files and game text

- Text files open in the text editor. After unlocking, **Save** (Ctrl+S) writes them into `mods`, keeping encoding,
  line endings and tabs. Its find bar replaces one match or all of them at once (Ctrl+H), see
  [Text editor](@/guide.md#text-editor).
- Game text (`.gxt2`) and audio name tables (`.nametable`) are edited as text and converted back when saving. The
  conversion is lossless for every text table of the game.

## Undo and history

Changes to files are recorded in `mods/.openrage/journal`.

- **Undo** (Ctrl+Z) reverts changes step by step, back to the original files. OpenIV has no undo.
- **History** (Ctrl+H) lists every change and installed package in its own window; *View → History in its own window*
  switches to the file list instead.
- **Restore game files** in the history puts back the originals of archives that were
  [changed in place](#writing-into-the-game-files).

## OpenIV packages (.oiv)

### Installing

**Install package (.oiv)…** (Ctrl+O, in ModHub and in the Mods menu), dropping the file on the window, or
`openrage-gui package.oiv` opens the package in a window of its own. Nothing is written until you press **Install**.

{{ <shot image="oiv-install.png" alt="The window that installs an OIV package: a banner says it is ready, below it the files it adds and replaces, sorted by archive" /> }}

- The **banner** at the top says whether the package can be installed, and if not, why.
- **Overview** shows the author, the description, how many files change and where they go.
- **Changes** lists every file, grouped by archive: added, replaced, edited or deleted.
- **Problems** explains what stops the installation, and notes that do not. A file the package expects but your game lacks
  usually means that it was made for another version of the game. *Show technical details* has the exact messages.

Changes go to `mods`; new loose files such as `.asi` plugins go to the game folder, where loaders expect them. Afterwards
the window says what was installed and how to take it back. If something fails, it says whether anything was already
written.

Edits that remove or replace an XML entry your game does not have (many packages clean up after their own older versions)
are skipped with a note. An edit that should add something to a place that does not exist still stops the installation.

### What is supported

Packages of format 2.x:

| Kind | Supported |
|---|---|
| Files | added to or deleted from the game and from archives, also nested ones |
| Archives | new archives and DLC packs (`createIfNotExist`) |
| Text edits | `add`, `insert`, `replace`, `delete` with Equal, StartWith or Mask |
| XML edits | by XPath: `add` (First, Last, Before, After), `replace`, `remove`, keeping the formatting |
| PSO edits | `<pso>`: binary metadata (`.ymt`, `.ymf`, `.ytyp`, … in PSO form) is converted to XML, edited with the same commands as `<xml>`, and written back as PSO |

PSO edits work on the XML OpenRAGE shows for the file (**View as XML**, `openrage xml`), the same as CodeWalker's:
hashes appear as their names where the name is known, otherwise as `hash_XXXXXXXX`; names that an XPath compares with
(`Item[modelName = 'adder']`) are always recognised. The file keeps its own structure definitions, so the edit can
change values and add or remove items, but not invent fields the file's structures do not have; the preview says so
before anything is written. Written back unchanged, 80% of GTA V's PSO files come out byte for byte the same and every
one reads back to the same XML (`openrage verify --meta --rebuild`); the rest differ only in bytes the XML does not
carry, such as the unused fourth number of a 3D vector.

### Uninstalling

Every installed package can be **uninstalled** from **History** (or `openrage oiv uninstall`). OpenIV cannot do that.

### Creating a package

**Create OIV package…** (ModHub or the Mods menu) puts your changes into one `.oiv` file that others install with OpenRAGE
or OpenIV. It goes step by step:

1. **Source:** *My changes in the mods folder*, or *A folder laid out like the game* (`update/update.rpf/common/data/x.meta`
   goes into `common/data` of `update.rpf`).
2. **Changes:** choose which of your changes go in. Packs you added to `dlclist.xml` are written as additions, so the list
   of the person who installs it keeps its other entries.
3. **Details:** name, version, author, a description and an icon.
4. **Summary**, then **Save package…**

On the command line: `openrage oiv export` and `openrage oiv pack`. Packages made this way were installed again with
OpenRAGE in tests; installing them with OpenIV has not been tried.

### Not supported yet

`<pso>` edits of metadata in resource form (`RSC7` `.ymt` files such as ped variations) are refused with an
explanation; only PSO files can be edited that way. `<defragmentation>` is skipped, as it only saves disk space.

## DLC packs (GTA V)

A DLC pack is an archive (`dlc.rpf`) that the game loads in addition to its own files, the way Rockstar ships its updates.
Add-on vehicles in a pack of their own replace nothing and are easy to remove again.

**New DLC pack…** (ModHub, File or Mods menu) builds one in a few steps:

{{ <shot image="dlc-pack.png" alt="The wizard for a new DLC pack, at the step that asks what goes into the pack: add-on vehicles are chosen" /> }}

- **Name:** lowercase letters, digits and `_`, e.g. `my_cars`.
- **Kind:** an *empty skeleton*, *add-on vehicles* (`vehicles.meta`, `carcols.meta`, `handling.meta` … with their `.yft`
  and `.ytd`), or *models, textures and maps*.
- **Content:** the folder with your files. OpenRAGE puts each file where the game's own packs keep it and shows the list.
- **Options:** where the pack goes: *into the game* (`mods/update/x64/dlcpacks/<name>/dlc.rpf`, added to `dlclist.xml` so
  the game loads it), *into a folder*, or *as a package (.oiv) to share*. The load order decides which pack wins when two
  change the same file.

In the game, the pack and its entry in `dlclist.xml` are one step in the history: one **Undo** takes both back. On the
command line: `openrage dlc new`.

**Not checked in the game:** the packs were checked with OpenRAGE's own reader and installer only.

## ASI mods (GTA V)

ASI mods (trainers, scripts for Script Hook V) are DLLs that a **loader** in the game folder loads when GTA V starts.
**Mods → ASI mods…** opens a window (or `openrage asi` in a terminal) that shows what is installed and why mods
would not load:

- the loader and whether it fits the game: GTA V Enhanced needs its own loader (`xinput1_4.dll` from Script Hook V for
  Enhanced); the older `dinput8.dll` loader is for GTA V Legacy. OpenRAGE tells them apart by what the files say about
  themselves, not by their names;
- whether Script Hook V is installed;
- each `.asi` file, with a switch: **off** puts it aside in `.openrage/disabled-asi` in the game folder, **on** puts it
  back. Nothing is deleted. **Install ASI mod…** copies one into the game folder, recorded in History (undo removes it).

**Linux (Proton):** Wine uses its own copy of the DLL the loader stands in for, so no ASI is ever loaded, unless the
game's prefix tells Wine to take the game's DLL first. **Let Proton load the ASI loader** sets exactly that for the
game's prefix (`compatdata/<app id>/pfx/user.reg`, backed up first as `user.reg.openrage-backup`), and can be taken
back the same way. The game must be closed. When the loader is there but Proton would not load it, a hint above the file
list says so, with the same button; dismiss it with ✕ (remembered for that game). Instead, the launch option `WINEDLLOVERRIDES="xinput1_4=n,b" %command%`
(with the loader's name) does the same for one game.

> [!WARNING]
> ASI mods are for story mode only. GTA Online bans modified games, and the anti-cheat BattlEye that GTA V Enhanced
> starts with may stop ASI loaders.

## Mods folder

OpenRAGE understands the `mods` folder of OpenIV.asi, where a file at `mods/<path>` replaces `<path>` in the game. It
never changes that layout; it only shows what it means.

### A loader for the mods folder

The game only reads the `mods` folder through a plugin that loads it (`OpenIV.asi`, `OpenRPF.asi` or
`RageOpenV.asi`) and an ASI loader. When a GTA V has files in `mods` but lacks one of the two, a hint above the file
list says so. **Download and install** fetches what is missing from its authors' GitHub releases, checked by SHA-256:

- [RageOpenV](https://github.com/Chiheb-Bacha/RageOpenV) 1.0 (GPL-3.0), which loads the `mods` folder;
- [Ultimate ASI Loader](https://github.com/ThirteenAG/Ultimate-ASI-Loader) 10.1.2 (MIT), as `dinput8.dll`.

Neither comes with OpenRAGE. The files go into the game folder as one step in **History**, so **Undo** removes them
again; a file that is already there is left alone. ✕ hides the hint for that game.

### Preview with mods

**Preview mods** in the toolbar (or *Preview with mods* in ModHub and the Mods menu) shows the game the way it sees itself.
It only changes this view, not the game:

| Mark | Meaning |
|---|---|
| *mod* | the file is replaced by one in `mods` |
| *new* | the file exists only in `mods` |
| *has mods* | the folder contains mods |

### Comparing with the original

Inside a modded archive every folder is compared with the original: entries are marked *added* (green), *changed*
(orange) or *removed* (red, greyed out, with a preview of the original).

### All changes at once

**Compare mods** lists every difference of all mods across nested archives — including complete copies of game archives that
contain no change at all and can simply be deleted.
