+++
title = "Explorer and search"
description = "The OpenRAGE explorer: the areas on the left, folder tree and file list, the asset explorer for vehicles, weapons, peds and props, ModHub, favourites, exporting, keyboard shortcuts, the search across the whole game, guided tours, settings, updates, the log and plugins."

[extra]
docs = true
lead = "Find your way around the game: browse archives like folders, look at every vehicle with its picture, and search everything at once."
toc = true
+++

New here? Start with [Getting started](@/getting-started.md). Prefer a terminal? See the [command line](@/cli.md).

## Starting

Start `openrage-gui`, or `openrage-gui <virtual path>` to open a folder or file directly.
With several games set up, OpenRAGE first shows a small window that asks which one to open (unless one is ticked as
*Always open this game*); the explorer opens with the game chosen there.
**File → Switch game…** changes the game later.

### Guided tours

The first time you open a part of OpenRAGE, a short tour points at its most important controls: the File Explorer, the
asset lists, the 3D viewer, the map and the text editor. *Next* goes on, *Skip this tour* (or Esc) closes it, and *Show no
more tours* turns all of them off.

**Help → Tour of this view** shows the tour again. **Settings → Behaviour → Tours** lists every tour, including one of
the settings themselves, to start one or have them all shown again.

## The window

{{ <shot image="overview-dark.png" alt="The File Explorer with the areas on the left, the folder tree, a vehicles archive and the preview of a car" /> }}

### Areas

The bar on the left switches between the parts of OpenRAGE. *Collapse* at its top folds it to its icons.

| Area | What it is for |
|---|---|
| **File Explorer** | the game's files and archives (the rest of this section) |
| **ModHub** | install, create and manage mods ([more](#modhub)) |
| **Vehicles**, **Weapons**, **Peds**, **Props** | the [asset explorer](#asset-explorer), for GTA V |
| **World map** | the game's world in 3D, in its own window ([Maps](@/viewers.md#maps)) |
| **History**, **Favourites**, **Plugins** | open their own windows |

### Toolbar and action bar

- The **top bar** holds Back, Forward and Up, the address bar, the search and the edit mode switch
  (*Read-only* / *Editing*, or *Editing game files* when you chose to
  [write into the game files](@/modding.md#writing-into-the-game-files)).
- The **action bar** below it has icons for the file list: new folder, import, replace, rename, delete, extract,
  open in viewer and undo. Actions that do not apply to the selection are greyed out; while editing is locked, the edit
  buttons ask to unlock it first. On the right: **Preview mods**, **Compare mods**, **History**, **Install .oiv…**, the
  theme switch and the settings.

### Folder tree and file list

- The folder tree shows the game folder. Archives, including archives inside archives, open like folders. A folder
  has an expand arrow only if it holds folders or archives.
- The file list is sortable and shows a format icon for each file (textures, models, maps, data, audio, scripts …);
  Windows programs (`.exe`) show their own icon. View → File icons switches between *Colourful* icons and *Line
  drawings*.
- Files that contain other files (texture dictionaries, audio containers) carry a badge on their icon.
- A file that takes a moment to open shows a spinner in place of its icon.
- **Groups:** the list is grouped by file type: folders first, archives second, then the other types. A click on a
  heading such as *Archive (24)* folds that group away or shows it again, in the list and in the icon views.
  View → Group by (or Settings → Appearance) switches to *Category* or *Nothing*; View → *Fold all groups* and *Show
  all groups* (also buttons above the list) do it at once. Search results and the history keep their own order.
- The **address bar** has clickable breadcrumbs. The `›` after a place opens a menu of the folders and archives in
  it, to go there directly. Click the free space (or press Ctrl+L) to type a path.
- The **status bar** says how many items are shown and, with a selection, how many are selected and their total size.
- **Views:** the buttons above the list (or View → List, Icons, Large icons; Ctrl+1, Ctrl+2, Ctrl+3) show the files
  as a list with columns or as icons. In the icon views the arrow keys move left, right, up and down.
- **Filter:** the funnel button above the list (Ctrl+Shift+F) opens a field that narrows the list to names containing
  the text; Esc or the × in the field clears and closes it.
- **Selecting several files:** Ctrl+click adds or removes a row, Shift+click takes everything up to it, Ctrl+A takes
  all. A plain click goes back to one row. *Extract…*, *Export to* and *Delete* work on the whole selection.
- **Legend:** Help → Legend… opens a window with four tabs, *File types*, *Folders*, *Marks* and *Info column*: every
  icon, mark and word of the Info column with what it means. The file types stand under the icon they are shown with.
  The filter field narrows every tab. The coloured stripe, the type and the Info of a row say the same in a tooltip.

### Preview and info panel

- Selecting a file shows it in the preview: text in a fixed-width font, textures and pictures (`.png`, `.jpg`, `.dds`,
  …), 3D models, sounds, the icon of a Windows program, or a hex dump. F9 (or View → Preview pane) hides and shows the
  preview.
- The info panel lists the file's details: type, size, version, format, mip levels, meshes, triangles …
- A texture dictionary previews up to 16 of its textures at once; a drawable dictionary shows all its objects side by side.

### Opening files

- **Double-click** opens folders and archives, and everything else in a window of its own. Several can be open at once,
  for example to compare models.
- **Texture dictionaries** open in the [texture window](@/viewers.md#textures), **audio containers** in the
  [audio player](@/viewers.md#audio). Right-click → *Show the contents in the file list* lists what they hold like a
  folder instead; that is where you replace, add and remove textures. Settings → Behaviour → Windows makes the list the
  rule.
- Models open in the [3D viewer](@/viewers.md#the-viewer-window) (also Ctrl+Enter).
- XML files open in the **XML window**, whether they are text (`.xml`, `.meta`, XML in a `.dat`, …) or binary
  metadata (`.ymt`, `.ymap`, …): a tree of the structures, named by their name field (e.g. `CHandlingData #2 ·
  ADDER`), the values of the selected one, and the XML with syntax colours. *Edit as text* opens a text file in the
  editor.
- Other text files (`.dat`, `.ini`, `.ide`, …) open in the **text editor**; right-click → *Open in text editor* opens XML
  there directly. Right-click → *Open with system app* opens a read-only copy in your default program.

What each format looks like is described in [Viewing files](@/viewers.md).

### Text editor

The text editor numbers every line beside the text and says below it how many lines the file has (*Lines: 212*).

- **Find (Ctrl+F)** at the top shows a bar above the text. Type what you are looking for: the first match is selected
  and the bar counts them (*3 of 12*). Enter, F3 or *Next match* go to the next one, Shift+F3 or *Previous match* to
  the one before; after the last match it starts again at the first. *Match case* tells upper and lower case apart.
  Esc closes the bar.
- **Replace (Ctrl+H)**, the button beside the find field, adds a field for the new text. *Replace* changes the selected
  match and goes on to the next, *Replace all* changes every match and says how many. Finding works in every text;
  replacing needs [edit mode](@/modding.md#edit-mode) and a file that can be changed.
- **Undo (Ctrl+Z)** beside them takes the last replace back, a *Replace all* in one go. It reaches back one replace, and
  only until you type in the text again: from then on Ctrl+Z undoes your typing as usual.
- *Find…* and *Replace…* are in the right-click menu of the text as well.

A replace changes the text in the window; the file changes when you
[save](@/modding.md#text-files-and-game-text).

## Asset explorer

**Vehicles**, **Weapons**, **Peds** and **Props** on the left list what GTA V (Legacy and Enhanced) knows of each, by
name instead of by file: one card per asset, with a picture. For other games these areas are not shown.

{{ <shot image="assets-vehicles.png" alt="The Vehicles area: cards with pictures of vehicles, with classes to filter by and a search field" /> }}

- **Find:** type a name or a hash into the search, pick a class from the chips (a long row scrolls with the mouse
  wheel), or show only the base game or one DLC pack.
- **Details:** a click on a card shows its numbers, its hashes (click to copy), where its model lies and where it is
  defined: handling for vehicles, components for weapons.
- **Open in 3D view**, or a double-click on the card, opens the model with its textures and colours.
  The button beside a file's path shows it in the File Explorer.
- **Modded assets** carry a *Mod* mark. *Render again* makes a picture with the mod; *Back to original* and *Picture with
  mod* switch between the two.

### Preview pictures

The pictures of vehicles, weapons and peds do not come with the program. The first time you open one of these areas,
OpenRAGE asks whether it may download them (about 16 MB, from
[openrage-thumbnails](https://github.com/openRAGE-org/openrage-thumbnails) on GitHub). After **Download pictures** it also
looks for a newer pack once per start; after **No, thanks** it asks GitHub nothing.

Without a picture, a card shows a symbol. **Make missing pictures** at the top renders the missing ones of the cards shown
from your own game, in the background. Props always start without pictures: there are about 14,600.

## ModHub

ModHub gathers everything about mods on one page: **OIV packages** to install, **Create a package** to share your own
changes, **DLC packs**, **ASI mods**, and **Your changes** with *Compare mods* and *History*. *Preview with mods* at the top
shows the game with the files of the `mods` folder in place.

{{ <shot image="modhub.png" alt="The ModHub page with cards for OIV packages, creating a package, DLC packs, ASI mods and your changes" /> }}

The same commands are in the **Mods** menu. How each of them works: [Modding](@/modding.md). A mod store is planned and not
there yet.

## Favourites

The **Favourites** menu keeps places of the open game: folders, archives, folders inside archives and single files.

- **Favourites → Add this place** (Ctrl+D) saves the folder or archive on show. **Add to favourites** (with a star) in
  the context menu of the file list and the folder tree saves a row: into *Favourites* itself, one of the three
  folders used last, or **Choose folder…**, where you pick a folder or type a new one. Folders nest: `Cars / Sports`
  makes *Sports* inside *Cars*.
- A click on a favourite opens it. A saved file opens its folder with the file selected. If the place is gone, OpenRAGE
  says so and offers to remove the favourite.
- **Favourites → Manage…** (or **Favourites** on the left) shows the favourites as a tree. Double-click opens one; pick a
  favourite or a folder to rename it, move it to another folder, move it up or down, or remove it. Removing a folder asks
  whether its favourites go with it or move up.
- **Favourites → Import from OpenIV…** reads OpenIV's `Favorites.xml`. Its folders become favourite folders, and
  each place is found in the open game even if OpenIV's game folder was elsewhere; places already saved are skipped.

Favourites are kept per game in `settings.conf`.

## Extracting and exporting

**Extract…** (Ctrl+E) saves files, folders or whole archives as they are, also several selected at once into one folder.
**Export to …** converts them on the way out. Both run in the background and can be cancelled. What could not be saved is
listed at the end; the rest still arrives.

### One file

Right-click a file to see what it can be exported to:

| File | Export to |
|---|---|
| Texture dictionaries, single textures, loose `.dds` | PNG, DDS |
| Particle dictionaries (`.ypt`) | PNG, DDS (their textures) |
| Models | glTF (`.glb`, opens in Blender and most 3D programs) |
| GTA V models, texture dictionaries and audio containers | openFormats, OpenIV's text formats |
| Audio containers (`.awc`) | WAV |
| Metadata (`.ymap`, `.ytyp`, `.ymt`, …) | XML |
| Game text (`.gxt2`, …) | text (`.oxt`, `.txt`) |
| Scaleform movies (`.gfx`) | SWF |

PNG is a plain picture; DDS keeps the game's own format with all mip levels.

### Folders, archives and several files

For these, right-click → **Export to** (or File → Export to) is a menu:

| Entry | Result |
|---|---|
| Textures as PNG… / as DDS… | every texture dictionary becomes a folder named after it, with one image per texture |
| Metadata as XML… | every metadata file becomes `name.ymap.xml` |
| Models as glTF… | every model becomes `name.glb` with its textures inside |
| Audio as WAV… | every audio container becomes a folder with one `.wav` per sound; music and speech streams become one `name.wav` |
| Models, textures and audio as openFormats… | OpenIV's `.odr`, `.oft`, `.odd`, `.otd` and `.oac` with their folders (GTA V) |
| Everything that can be converted… | PNG, XML, glTF and WAV |

It goes down into folders and archives. Files of a kind without a converter are extracted as they are, and the summary
says how many.

### Show in File Explorer

Right-click → **Show in File Explorer** selects the file in your system's file manager. For a file inside an archive it
shows the archive. File → *Open game folder in file manager* opens the game folder.

## Menus and keyboard

Every action is in the menu bar (File, Edit, View, Go, Favourites, Mods, Tools, Help) with its shortcut. Right-click a file
for the actions that apply to it, or the empty part of the list for the folder itself: new folder, import, select all,
refresh. The other windows have right-click menus too.

| Keys | Action |
|---|---|
| Arrow keys, Page Up/Down, Home/End | Move in the list |
| Enter | Open |
| Ctrl+Enter | Open the model or picture in the viewer |
| Backspace or Alt+Up | Up one folder |
| Alt+Left / Alt+Right | Back / forward |
| Ctrl+L | Type a path |
| Ctrl+F | Search |
| Ctrl+Shift+F | Filter the list |
| Ctrl+D | Add this place to the favourites |
| Ctrl+E | Extract |
| Ctrl+O | Install a package (`.oiv`) |
| Ctrl+H | History |
| F9 | Hide or show the preview |
| Ctrl+1 / Ctrl+2 / Ctrl+3 | List / icons / large icons |
| F2 / Delete | Rename / delete, for files on disk: to the trash (in edit mode) |
| Ctrl+Shift+N | New folder (in edit mode) |
| Ctrl+Z | Undo |
| Ctrl+, | Settings |
| F1 | All keyboard shortcuts |

In the [text editor](#text-editor), Ctrl+F, Ctrl+H, F3 and Ctrl+Z belong to its find bar.

## Search

The magnifier in the toolbar (or Ctrl+F) opens the search window. Type and press Enter. A double-click on a hit
(or *Go to its folder*) selects it in the File Explorer, *List in main window* shows all hits there.

{{ <shot image="text-search.png" alt="The search window with its filters and the hits for zentorno" /> }}

OpenRAGE keeps a search index of the whole game. It is built once in the background; after a game update only the
archives that changed are read again. The status bar shows how far it is, and can stop it and go on later.

### What you can search for

| Type | Example | Finds |
|---|---|---|
| Names | `adder` | any part of a file or folder name, exact matches first |
| Hashes | `0xB779A091`, `B779A091`, `3078201489`, `-1216765807` | the name behind the hash (`adder`), files with that name hash and game text with that label hash |
| Text | `weapon pistol` | words in XML/META/DAT/UGC files, audio name tables and game text; all words must occur |

Game text is filtered to one language, by default your system language.

A file found by its text says where: after its size and type, the hit names the line with the most of the words and
how often they occur in the file, for example *line 8 · 2 matches*. These details follow a moment after the hits
themselves, from the top of the list down. A text that is all on one line only gets the count.

### Filters

**Filters** in the search window narrows the hits by file extension, archive or folder, kind, what has to match and
size. You can also type them, with or without other words:

| Operator | Meaning |
|---|---|
| `ext:ydr,ytd` | the name ends in one of these extensions |
| `in:x64e.rpf`, `in:levels/gta5` | only in this archive or folder |
| `kind:resource` | `file`, `resource`, `archive` or `folder` |
| `only:name` | only `name`, `hash` or `text` hits |
| `size:>1mb` | `>`, `>=`, `<`, `<=`, a range such as `10kb..2mb`, or an exact size |

A minus in front turns `ext:`, `in:` and `kind:` around: `-ext:xml`, `-in:mods`.

### From the address bar

Typing `?query` into the address bar lists the hits in the main window; Back returns to the results.

## Settings

**Settings** (gear button, File → Settings… or Ctrl+,) has four tabs. Changes apply at once; there is no Save button.

{{ <shot image="settings.png" alt="The Appearance page of the settings: interface language, theme and accent colour" /> }}

- **Appearance:**
  - *Language*: the system's language, English, German or Spanish, see [Interface language](#interface-language);
  - *Colours*: the theme (light, dark or system) and the accent colour;
  - *Text*: the size of all text;
  - *Animations*: *Reduce motion* makes pages, panels and dialogs appear at once;
  - *File list*: list or icons, the file icons, how the list is grouped.
- **Game:** *Open game* (*Switch game…*, *Add or change a game…*) and *At start* (whether to ask which game to open).
- **Behaviour:**
  - *Windows*: whether the history, texture dictionaries and audio containers open in their own windows, and on Linux
    whether the window is opened on X11 (see [dropping files on Linux](#dropping-files-on-linux));
  - *Mods*: whether changes go [into the game files](@/modding.md#writing-into-the-game-files) instead of the `mods`
    folder, whether a copy of a game archive is kept before it is changed in place, and whether the game is shown with mods;
  - *Updates*: whether OpenRAGE looks for a new version at start and whether pre-releases count (see
    [Updates](#updates));
  - *Tours*: see [Guided tours](#guided-tours);
  - *Log*: how much goes into the [log file](#log-file);
  - *GTA VI names*: a list of file names for GTA VI (see [GTA VI](@/gta-vi.md#names)).
- **Plugins** (also Tools → Plugins…): installing, which are on, their permissions, the plugin folder; see
  [plugins](#plugins).

### Interface language

OpenRAGE speaks English, German and Spanish. It follows the system's language until you pick one under
**Settings → Appearance → Language**; the change applies at once. Some messages and the details of files stay English.
The German and Spanish texts were first translated by a machine, so corrections are welcome: the
[translation guide](https://github.com/Two-Play/openRAGE/blob/develop/docs/translating.md) says how to help, also with a new
language.

### 3D without a graphics card

When no graphics card can be used, the 3D views say so (*Software rendering*) and are drawn slowly by the processor.

### Dropping files on Linux

In a Wayland session OpenRAGE opens its window on Wayland, where files dragged from a file manager do not arrive yet
(the window library has no file drops on Wayland). To drop files, turn on Settings → Behaviour → *Open the window on
X11 instead of Wayland* and restart, or start once with `OPENRAGE_X11=1`. The window then runs through XWayland, which
can look less sharp with fractional scaling. In an X11 session, on Windows and on macOS drops work as they are.

## Updates

When a new version is out, a notice above the file list offers **Update now**, then **Restart now**. **Help → Check
for updates…** asks at any time. How it works and what it does with each kind of download: see
[Updating](@/getting-started.md#updating).

## Log file

OpenRAGE writes what it does and what went wrong to `openrage.log`: in `~/.local/state/openrage/logs` on Linux, and in
OpenRAGE's cache folder on Windows and macOS. **Help → Open log** opens it, **Help → Show log folder** shows the folder;
please attach the log when you report a problem. At 1 MB the file becomes `openrage.old.log`, so at most about 2 MB are
kept. It holds no file contents and no keys.

**Settings → Behaviour → Log** sets how much is written: **Off (no log)**, **Errors only**, **Errors and warnings**, **Normal**, **Detailed (debug)** or **Everything (trace)**. For a
single start, `OPENRAGE_LOG=debug` (or another level) overrides it.

## Plugins

Plugins add previews and actions for file types OpenRAGE does not handle itself. They are WebAssembly programs that run
in a sandbox: a plugin sees only the files you open with it. If you allow it, it can also read the game's files or change
them (see *Changing files* below). It cannot open other files on your computer or go online.

- **Install:** **Settings → Plugins → Install plugin…** installs a plugin package (`.orp`); opening an `.orp` with
  OpenRAGE (a double-click, once OpenRAGE is the file manager's app for it; the Flatpak sets that up) does the same. You first see what the plugin is, what it may do and its SHA-256 checksum (compare it with
  the one the author publishes). **Uninstall** removes it again. A plugin folder also works: put it into your plugin
  folder (`~/.config/openrage/plugins` on Linux, `%APPDATA%\openrage\plugins` on Windows, or `plugins` next to the
  program); **Open plugin folder** opens it, **Reload plugins** picks up new ones. The download comes with four example plugins: *Strings* (shows and
  exports the readable text of any file), *Text patch* (applies an OpenIV `.oxt` file to a `.gxt2`) and *OBJ tools*
  (exports models as OBJ with their textures, shows `.obj` files in 3D, replaces props and vehicle bodies with an OBJ)
  and *Hex tools* (a number and RAGE hash converter in the **Tools** menu, and hex dumps of any file).
- **Enable:** **Settings → Plugins** lists each plugin with what it does, its licence and the permissions it asks
  for. New plugins are off; turning one on grants what it asks for. A new version that asks for more is off again
  until you confirm. Plugins that cannot be loaded are listed with the reason.
- **File list:** plugins name the file types they add and give them an icon.
- **Preview:** files OpenRAGE has no viewer for are shown by a plugin (text, tree, table, picture or a 3D model in
  the model view, with **Open viewer** and **Export glTF…**). The info panel
  names the plugin and shows its messages and errors. A plugin for every type (like *Strings*) only gets binary files.
- **Context menu:** plugin entries such as **Export strings…**. One result is saved with a save dialog, several into
  a folder you pick. Some actions also work on whole folders and archives (progress in the status bar, **Cancel**
  stops), and some ask for a file first, like the patch for **Apply text patch…**.
- **Changing files:** plugins with the *write-mods* permission can change game files. That only works while editing
  is unlocked; the changes go into the `mods` folder (or into the game's archives, if you chose to write there), and each run is one entry in
  **History** that you can undo.
- **Tools:** some plugins add a small window of their own to the **Tools** menu, such as *Hex tools*' number
  converter: fill in the fields and the result follows as you type; **Copy result** copies it.
- **Command line:** everything also works with [`openrage plugin`](@/cli.md#plugins).

Want to write one? See [Writing plugins](@/plugins.md).

## About and licenses

**Help → About OpenRAGE** shows the version, OpenRAGE's license (GPL-3.0, and AGPL-3.0 for the TFIT2 cipher), a link
to the source code, the credits, and every third-party crate with its license. The same list is on the
[licenses page](@/licenses.md).
