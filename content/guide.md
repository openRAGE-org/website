+++
title = "Explorer and search"
description = "The OpenRAGE explorer: folder tree, file list and its groups, favourites, preview, viewer windows, menus and keyboard shortcuts, the search across the whole game, settings, updates, the log and plugins."

[extra]
docs = true
lead = "Find your way around the game: browse archives like folders and search everything at once."
toc = true
+++

New here? Start with [Getting started](@/getting-started.md). Prefer a terminal? See the [command line](@/cli.md).

## Starting

Start `openrage-gui`, or `openrage-gui <virtual path>` to open a folder or file directly.
With several games set up, OpenRAGE first shows a small window that asks which one to open (unless one is ticked as
*Always open this game*); the explorer opens with the game chosen there.
**File → Switch game…** changes the game later.

## The window

### Toolbar and action bar

- The **top bar** holds Back, Forward and Up, the address bar, the search and the edit mode switch
  (*Read-only* / *Editing*).
- The **action bar** below it has icons for the file list: new folder, import, replace, rename, delete, extract,
  open in viewer, undo, and fold or show all groups. Actions that do not apply to the selection are greyed out. On its
  right: **Mods**, **Changes**, **History**, **Install .oiv…**, the theme switch and the settings.

### Folder tree and file list

- The folder tree shows the game folder. Archives, including archives inside archives, open like folders. A folder
  has an expand arrow only if it holds folders or archives.
- The file list is sortable and shows a format icon for each file (textures, models, maps, data, audio, scripts …);
  Windows programs (`.exe`) show their own icon. View → File icons switches between *Colourful* icons and *Line
  drawings*.
- Files that contain other files (texture dictionaries, audio containers) carry a badge on their icon.
- **Groups:** the list is grouped by file type: folders first, archives second, then the other types. A click on a
  heading such as *Archive (24)* folds that group away or shows it again, in the list and in the icon views.
  View → Group by (or Settings → Appearance) switches to *Category* or *Nothing*; View → *Fold all groups* and *Show
  all groups* do it at once. Search results and the history keep their own order.
- The **address bar** has clickable breadcrumbs. The `›` after a place opens a menu of the folders and archives in
  it, to go there directly. Click the free space (or press Ctrl+L) to type a path.
- The **status bar** says how many items are shown and, with a selection, how many are selected and their total size.
- **Views:** the buttons above the list (or View → List, Icons, Large icons; Ctrl+1, Ctrl+2, Ctrl+3) show the files
  as a list with columns or as icons. In the icon views the arrow keys move left, right, up and down.
- **Filter:** the funnel button above the list (Ctrl+Shift+F) opens a field that narrows the list to names containing
  the text; Esc or the × in the field clears and closes it.
- **Selecting several files:** Ctrl+click adds or removes a row, Shift+click takes everything up to it, Ctrl+A takes
  all. A plain click goes back to one row. *Extract…* and *Extract as* work on the whole selection.
- **Legend:** Help → Legend… opens a window with four tabs, *File types*, *Folders*, *Marks* and *Info column*: every
  icon, mark and word of the Info column with what it means. The file types stand under the icon they are shown with.
  The filter field narrows every tab. The coloured stripe, the type and the Info of a row say the same in a tooltip.
- **Text size:** View → Text size (or Settings → Appearance) makes text, list rows and icons smaller or larger, in
  every window.

### Preview and info panel

- Selecting a file shows it in the preview: text in a fixed-width font, textures and pictures (`.png`, `.jpg`, `.dds`,
  …), 3D models, sounds, the icon of a Windows program, or a hex dump. F9 (or View → Preview pane) hides and shows the
  preview.
- The info panel lists the file's details: type, size, version, format, mip levels, meshes, triangles …
- A texture dictionary previews up to 16 of its textures at once; a drawable dictionary shows all its objects side by side.

### Viewer windows

- **Double-click** opens folders, archives and texture dictionaries.
- Models and textures open in their own **viewer window** (also Ctrl+Enter). Several can be open at once, for example
  to compare models.
- XML files open in the **XML window**, whether they are text (`.xml`, `.meta`, XML in a `.dat`, …) or binary
  metadata (`.ymt`, `.ymap`, …): a tree of the structures, named by their name field (e.g. `CHandlingData #2 ·
  ADDER`), the values of the selected one, and the XML with syntax colours. *Edit as text* opens a text file in the
  editor.
- Other text files (`.dat`, `.ini`, `.ide`, …) open in the **text editor**; right-click → *Edit* opens XML there
  directly. Right-click → *Open with system app* opens a read-only copy in your default program.

What each format looks like is described in [Viewing files](@/viewers.md).

### Favourites

The **Favourites** menu keeps places of the open game: folders, archives, folders inside archives and single files.

- **Favourites → Add this place** (Ctrl+D) saves the folder or archive on show. **Add to favourites** (with a star) in
  the context menu of the file list and the folder tree saves a row: into *Favourites* itself, one of the three
  folders used last, or **Choose folder…**, where you pick a folder or type a new one. Folders nest: `Cars / Sports`
  makes *Sports* inside *Cars*.
- A click on a favourite opens it. A saved file opens its folder with the file selected.
- **Favourites → Manage…** shows the favourites as a tree. Double-click opens one; pick a favourite or a folder to
  rename it, move it to another folder, move it up or down, or remove it. Removing a folder asks whether its favourites
  go with it or move up.
- **Favourites → Import from OpenIV…** reads OpenIV's `Favorites.xml`. Its folders become favourite folders, and
  each place is found in the open game even if OpenIV's game folder was elsewhere; places already saved are skipped.

Favourites are kept per game in `settings.conf`.

### Extracting

**Extract…** saves files, folders or whole archives, also several selected at once into one folder. It runs in the
background, can be cancelled, and its output matches OpenIV's. What could not be extracted is listed at the end; the
rest still arrives.

**Extract as** (context menu and File menu) converts on the way out:

| Entry | Result |
|---|---|
| Textures as PNG… / as DDS… | every texture dictionary becomes a folder named after it, with one image per texture |
| Metadata as XML… | every metadata file becomes `name.ymap.xml` |
| Models as glTF… | every model becomes `name.glb` with its textures inside |
| Everything that can be converted… | all of the above |

It works on the selection, on one row or on the open folder, and goes down into folders and archives. Files of a kind
without a converter are extracted as they are, and the summary says how many.

## Menus and keyboard

Every action is in the menu bar (File, Edit, View, Go, Favourites, Mods, Tools, Help) with its shortcut. Right-click a file for the actions that
apply to it: open, view, extract, export, replace, rename, delete, duplicate to the `mods` folder, copy name or path.
File → *Open game folder in file manager* shows the game folder in your system's file manager.

The other windows have right-click menus too:

- **XML window:** on a tree entry, expand or collapse, copy its name, its values or its XML, or *Show in XML* (jumps to
  its line); on a value, copy the value or the name; on an XML line, copy the line or the whole XML.
- **Viewer:** reset the view, look from the front, side or above, switch to the fly camera, export glTF (models) or
  save PNG (textures), show or hide the details, copy the path, close.
- **Text editor:** cut, copy, paste, select all, save, reload, unlock editing, wrap lines, show tabs, copy the path.

| Keys | Action |
|---|---|
| Arrow keys, Page Up/Down, Home/End | Move in the list |
| Enter | Open |
| Backspace or Alt+Up | Up one folder |
| Ctrl+L | Type a path |
| Ctrl+F | Search |
| Ctrl+Shift+F | Filter the list |
| Ctrl+D | Add this place to the favourites |
| F9 | Hide or show the preview |
| Ctrl+1 / Ctrl+2 / Ctrl+3 | List / icons / large icons |
| F2 / Delete | Rename / delete (in edit mode) |
| Ctrl+Z | Undo |
| F1 | All keyboard shortcuts |

## Search

The magnifier in the toolbar (or Ctrl+F) opens the search field; Enter searches, Esc or the × in the field folds it
away again. Selecting a hit shows the same preview as the file does in its folder, also for files inside nested
archives.

OpenRAGE keeps a search index of the whole game. It is built once in about 30 seconds; after a game update only the
archives that changed are read again.

### What you can search for

| Type | Example | Finds |
|---|---|---|
| Names | `adder` | any part of a file or folder name, exact matches first |
| Hashes | `0xB779A091`, `B779A091`, `3078201489`, `-1216765807` | the name behind the hash (`adder`), files with that name hash and game text with that label hash |
| Text | `weapon pistol` | words in XML/META/DAT/UGC files, audio name tables and game text; all words must occur |

Game text is filtered to one language, by default your system language.

### From the address bar

Typing `?query` into the address bar searches as well; Back returns to the results.

## Settings

**Settings** (gear button, File → Settings… or Ctrl+,) has four tabs, each divided into sections:

- **Appearance:** *Colours* (the theme: light, dark or system; the accent colour: a preset or any colour of your own),
  *Text* (the text size) and *File list* (list or icons, the file icons, how the list is grouped);
- **Game:** *Open game* (*Switch game…*, *Add or change a game…*) and *At start* (whether to ask which game to open);
- **Behaviour:**
  - *Windows*: whether the history opens in its own window, and on Linux whether the window is opened on X11 (see
    [dropping files on Linux](#dropping-files-on-linux));
  - *Mods*: whether a copy of a game archive is kept before it is changed in place, and whether the mods
    overlay is shown;
  - *Updates*: whether OpenRAGE looks for a new version at start and whether pre-releases count (see
    [Updates](#updates));
  - *Log*: how much goes into the [log file](#log-file);
  - *GTA VI names*: a list of file names for GTA VI (see [GTA VI](@/gta-vi.md#names));
- **Plugins** (also Tools → Plugins…): installing, which are on, their permissions, the plugin folder; see
  [plugins](#plugins).

The sun/moon button in the action bar switches the theme quickly.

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
in a sandbox: a plugin sees only the files you open with it and, if you allow it, reads the game's files. It cannot
change anything, open other files or go online.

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
  is unlocked; the changes go into the `mods` folder, never into the game's own files, and each run is one entry in
  **History** that you can undo.
- **Tools:** some plugins add a small window of their own to the **Tools** menu, such as *Hex tools*' number
  converter: fill in the fields and the result follows as you type; **Copy result** copies it.
- **Command line:** everything also works with [`openrage plugin`](@/cli.md#plugins).

Want to write one? See [Writing plugins](@/plugins.md).

## About and licenses

**Help → About OpenRAGE** shows the version, OpenRAGE's license (GPL-3.0, and AGPL-3.0 for the TFIT2 cipher), a link
to the source code, the credits, and every third-party crate with its license. The same list is on the
[licenses page](@/licenses.md).
