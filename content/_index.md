+++
# Landing page. Edit the text here; the layout is in templates/index.html.
# TOML note: plain keys must stay above the first [table] / [[list]] entry.
# Strings are Markdown (links, `code`, **bold**). Images are file names in static/images/.
title = "OpenRAGE – the open-source OpenIV successor"
description = "OpenRAGE is the free, open-source successor to OpenIV: mod GTA V (Legacy and Enhanced) and explore Red Dead Redemption 2 on Linux, Windows and macOS, with OpenIV's mods folder, .oiv packages, DLC packs and undo."

[extra]
# Small line above the headline.
eyebrow = "The open-source OpenIV successor"
# **bold** parts are shown in the accent colour.
headline = "The open modding toolkit for **RAGE engine** games"
# One short line under the headline; the longer description belongs in features_intro.
lead = "OpenIV's last release was in 2022. OpenRAGE picks up where it left off: same `mods` folder and `.oiv` packages, now open source, on Linux, Windows and macOS, ready for GTA V Enhanced and RDR2."
notice = """
OpenRAGE is an independent community project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
It is not made by or affiliated with the OpenIV team either.
It contains **no game files and no encryption keys**: keys are taken from your own copy of the game at runtime.
"""

# Section titles and intros
features_title = "Highlights"
features_intro = "What OpenRAGE can open, show and change today."
screenshots_title = "Screenshots"
screenshots_intro = "Click a picture to enlarge it, arrow keys browse."
games_title = "Supported games"
games_intro = "GTA V comes first and Red Dead Redemption 2 can be explored. GTA VI can be explored (read-only preview). GTA IV can be explored and modded too: archives, textures, models, collisions, animations, texts, maps in 3D and whole cutscenes."
details_summary = "Checked against the whole game"
download_intro = "On Linux, make the AppImage executable and start it, or install the Flatpak; otherwise unpack the archive and run `openrage-gui` (`openrage` for the command line). On first start the GUI detects your game and sets up the keys."
# Shown under the download intro.
beta_note = "**OpenRAGE is in beta** and can still contain bugs. If something goes wrong, please [report it](https://github.com/Two-Play/openrage/issues/new/choose)."
why_title = "Why switch from OpenIV"
why_intro = "OpenRAGE keeps what OpenIV got right — the `mods` folder, `.oiv` packages, the export formats — so your mods keep working. Switching costs nothing, and you gain this:"
compare_title = "OpenRAGE and OpenIV side by side"
compare_note = """
OpenIV supports more games and imports more kinds of models; both tools share the same `mods` folder, so you can use them side by side.
Out of date? [Open an issue](https://github.com/Two-Play/openrage/issues).
"""


# A short section that points to the GTA VI page (content/gta-vi.md).
[extra.community]
title = "Community"
intro = "OpenRAGE is made by its community. Ask questions, share what you made, report bugs or help with the code."

[extra.gta6]
title = "GTA VI"
text = "OpenRAGE opens GTA VI's archives: the map in 3D, models, textures, animations, sounds and videos. A read-only preview, with your own copy of the game."
link_text = "What works in GTA VI"
scripthook = "Coming soon: [OpenScriptHookVI](@/openscripthookvi.md), an open-source script hook for GTA VI, as soon as the PC version is out."

[extra.hero]
light = "overview-light.png"
dark = "overview-dark.png"
width = 1512
height = 945
alt = "OpenRAGE explorer showing a vehicles archive of GTA V with a 3D preview of a car"
# The hero is a slider between the light and dark picture.
light_label = "Light"
dark_label = "Dark"
range_label = "Compare light and dark mode"

# ---------------------------------------------------------------- Highlights

[[extra.features]]
icon = "🗂️"
title = "Explorer"
text = "Archives, even nested ones, open like folders; favourites, imported from OpenIV too."

[[extra.features]]
icon = "🚙"
title = "Asset explorer"
text = "GTA V's vehicles, weapons, peds and props with pictures, search and filters."

[[extra.features]]
icon = "🗺️"
title = "World map"
text = "Fly through the whole map in 3D: GTA V, GTA IV, RDR2 and GTA VI (beta)."

[[extra.features]]
icon = "📦"
title = "Make mods"
text = "Build `.oiv` packages, new archives and DLC packs for GTA V, step by step."

[[extra.features]]
icon = "🔎"
title = "Search"
text = "Names, hashes and full text of the whole game in milliseconds, with filters."

[[extra.features]]
icon = "🖼️"
title = "Textures"
text = "Every GTA V format incl. BC7: view, export, replace, add, remove."

[[extra.features]]
icon = "🚗"
title = "Models and animations"
text = "Complete vehicles and peds, animated, in their colours and liveries; glTF export."

[[extra.features]]
icon = "🔊"
title = "Audio"
text = "Every sound and radio track, with WAV export; replace GTA V's sounds with your own."

[[extra.features]]
icon = "📄"
title = "Metadata and game text"
text = "Maps and archetypes as XML; `.gxt2` text editable without loss."

[[extra.features]]
icon = "🎬"
title = "Cutscenes"
text = "Whole cutscenes in one scene, seen through the cutscene camera."

[[extra.features]]
icon = "🧱"
title = "Collisions and paths"
text = "Collisions, road networks and nav meshes in 3D."

[[extra.features]]
icon = "📜"
title = "Scripts and particles"
text = "Disassembled scripts; particle effects with their textures and models."

# --------------------------------------------------------------- Screenshots
# `dark` (optional) is shown instead of `image` in dark mode.

[[extra.screenshots]]
image = "model-viewer.png"
width = 1300
height = 845
alt = "A red sports car in the 3D viewer, with the panel for its colours and materials"
title = "Model viewer"
caption = "colours, parts, materials, glTF export"

[[extra.screenshots]]
image = "assets-vehicles.png"
width = 1512
height = 945
alt = "The Vehicles area of the asset explorer: cards with pictures of cars, planes and bikes, with classes to filter by"
title = "Asset explorer"
caption = "vehicles, weapons, peds and props"

[[extra.screenshots]]
image = "world-map.webp"
width = 1512
height = 945
alt = "The hills of Los Santos with the observatory in the map window, with the View panel"
title = "World map"
caption = "fly through the whole game (beta)"

[[extra.screenshots]]
image = "modhub.png"
width = 1512
height = 945
alt = "The ModHub page with cards for packages, creating a package, DLC packs, ASI mods and your changes"
title = "ModHub"
caption = "everything about mods in one place"

[[extra.screenshots]]
image = "oiv-install.png"
width = 1100
height = 720
alt = "The window that installs an .oiv package, with the list of files it adds and replaces"
title = "OpenIV packages"
caption = "see every change before it is made"

[[extra.screenshots]]
image = "dlc-pack.png"
width = 860
height = 580
alt = "The wizard for a new DLC pack, at the step that asks what goes into it"
title = "DLC packs"
caption = "add cars without replacing any"

[[extra.screenshots]]
image = "audio-player.png"
width = 980
height = 640
alt = "The audio player with the list of sounds in a container"
title = "Audio player"
caption = "play, export, replace"

[[extra.screenshots]]
image = "favourites.png"
width = 1512
height = 945
alt = "The Favourites menu with folders of saved places, over a GTA V vehicles archive"
title = "Favourites"
caption = "in folders, imported from OpenIV"

[[extra.screenshots]]
image = "settings.png"
width = 1000
height = 760
alt = "The Appearance page of the settings: interface language, theme and accent colour"
title = "Settings"
caption = "language, colours, updates"

[[extra.screenshots]]
image = "ped-animation.png"
width = 1300
height = 845
alt = "A pedestrian in a suit playing a walking animation in the 3D viewer, with the list of clips"
title = "Animations"
caption = "clips play on complete peds"

[[extra.screenshots]]
image = "nav-mesh.png"
width = 1300
height = 845
alt = "A nav mesh shown in 3D, coloured by kind of ground, with the list of kinds"
title = "Nav meshes"
caption = "where peds walk, in 3D"

[[extra.screenshots]]
image = "textures.png"
width = 1300
height = 845
alt = "The texture window with the markings of an ambulance"
title = "Textures"
caption = "preview, export, replace"

[[extra.screenshots]]
image = "text-search.png"
width = 1155
height = 756
alt = "The search window with its filters and the hits for zentorno"
title = "Search"
caption = "names, hashes and full text, with filters"

[[extra.screenshots]]
image = "xml-view.png"
width = 1155
height = 756
alt = "A map placement file in the metadata window: its structure as a tree and the values beside it"
title = "Metadata"
caption = "maps and archetypes as XML"

# ---------------------------------------------------------- Supported games
# Status: ok, partial, planned or none.

[extra.status_labels]
ok = "✓ Supported"
partial = "◐ Read"
planned = "○ Planned"
none = "– Not yet"

[[extra.games]]
name = "GTA V"
variant = "Legacy & Enhanced"
archives_status = "ok"
archives = "RPF7 read, incl. nested archives; edit in place in the mods folder, with undo; new archives and DLC packs"
formats_status = "ok"
formats = "textures · models · audio · animations · metadata · text tables · cutscenes · scripts · collisions · paths"

[[extra.games]]
name = "Red Dead Redemption 2"
archives_status = "ok"
archives = "RPF8 read with keys from your own game; changes go into the replace folder of Lenny's Mod Loader (not tried in the game yet)"
formats_status = "partial"
formats = "textures (view, replace same size), models (viewer, glTF export), texts, metadata, audio, animations, particles and the map in 3D"

[[extra.games]]
name = "GTA VI"
variant = "preview"
archives_status = "partial"
archives = "RPF9 read, incl. nested archives, with your own copy of the game (Xbox Series build)"
formats_status = "partial"
formats = "models, animations, textures, maps in 3D, collisions, navigation meshes, metadata, game text, audio and videos (read-only)"

[[extra.games]]
name = "GTA IV"
variant = "Complete Edition"
archives_status = "ok"
archives = "IMG3, RPF2 and RPF3 read: decryption with the key from your own GTAIV.exe, browsing and extracting in the GUI"
formats_status = "partial"
formats = "textures, models, collisions, animations and maps in 3D (DDS/PNG and glTF export), cutscenes with particle effects, texts (.gxt), placement files (.wpl) and scripts (disassembly); editing of archives, placements and textures"

# ------------------------------------------------------------- Why OpenRAGE

[[extra.reasons]]
icon = "🔓"
title = "Open source"
text = "GPL-3.0: read, check and improve the code."

[[extra.reasons]]
icon = "🐧"
title = "Linux, Windows and macOS"
text = "Native on Linux and Windows, Steam and Proton installs included; macOS as a preview."

[[extra.reasons]]
icon = "🛠️"
title = "Actively developed"
text = "Supports GTA V Enhanced, GTA VI can be explored. OpenIV's last release, 4.1, is from January 2022."

[[extra.reasons]]
icon = "↩️"
title = "Undo"
text = "Preview what an `.oiv` changes, undo edits in archives, uninstall packages."

[[extra.reasons]]
icon = "✅"
title = "Tested on the whole game"
text = "Every format is checked against every file of the game."

[[extra.reasons]]
icon = "🔁"
title = "No lock-in"
text = "Same `mods` folder, `.oiv` format and export output as OpenIV."

# Comparison table. `edge` marks the cell that is ahead: openrage, openiv or empty.

[[extra.compare]]
feature = "Price"
openiv = "Free"
openrage = "Free"

[[extra.compare]]
feature = "Source code"
openiv = "Closed"
openrage = "Open, GPL-3.0"
edge = "openrage"

[[extra.compare]]
feature = "Operating systems"
openiv = "Windows"
openrage = "Linux, Windows and macOS (preview)"
edge = "openrage"

[[extra.compare]]
feature = "Last release"
openiv = "4.1, January 2022"
openrage = "Actively developed"
edge = "openrage"

[[extra.compare]]
feature = "GTA V Enhanced"
openiv = "Released after OpenIV's last update"
openrage = "Supported"
edge = "openrage"

[[extra.compare]]
feature = "Other games"
openiv = "GTA IV, EFLC, Max Payne 3"
openrage = "RDR2 archives, textures, models, texts, metadata, audio, animations and map; GTA IV archives, textures, models, texts, placements and cutscenes; GTA VI read-only (preview)"
edge = "openiv"

[[extra.compare]]
feature = "OpenIV `mods` folder"
openiv = "Yes"
openrage = "Yes, same layout"

[[extra.compare]]
feature = "`.oiv` packages"
openiv = "Install"
openrage = "Install, preview, uninstall, create"
edge = "openrage"

[[extra.compare]]
feature = "Undo"
openiv = "No"
openrage = "Changes in archives and the mods folder"
edge = "openrage"

[[extra.compare]]
feature = "Search"
openiv = "File names"
openrage = "Names, hashes, full text"
edge = "openrage"

[[extra.compare]]
feature = "Model export"
openiv = "openFormats"
openrage = "glTF (Blender) and openFormats"

[[extra.compare]]
feature = "Model import"
openiv = "Yes"
openrage = "OBJ into GTA V Enhanced props and vehicle bodies (preview)"
edge = "openiv"

[[extra.compare]]
feature = "Sound import"
openiv = "WAV, openFormats"
openrage = "WAV, openFormats (GTA V, not streamed audio)"

[[extra.compare]]
feature = "Cutscenes"
openiv = "Files only"
openrage = "Play the whole scene"
edge = "openrage"

[[extra.compare]]
feature = "Command line"
openiv = "No"
openrage = "Yes"
edge = "openrage"
+++

<!-- This text is shown under "Checked against the whole game" in the Supported games section. -->

Every format is verified against the complete game (GTA V Enhanced):

| Format | Files checked | Result |
|---|---|---|
| Textures (`.ytd`) | 89,817 dictionaries, 341,701 textures | all decode; every dictionary rebuilds and reads back identically |
| Models (`.ydr`, `.yft`, `.ydd`) | 168,779 models | all load (583 million triangles) |
| Audio (`.awc`) | 7,758 containers, 252,742 sounds | all decode (279.8 hours) |
| Animations (`.ycd`) | 25,961 dictionaries, 332,771 clips | all evaluate |
| Metadata (`.ymap`, `.ytyp`, `.ymt`, `.ymf`, `.cut`, `.pso`) | 30,280 files | all convert to XML; all 4,943 PSO files convert back (3,973 byte-identical, the rest to the same XML) |
| Text tables (`.gxt2`, `.nametable`) | 19,858 files, 9.16 million strings | text → binary is byte-identical |
| Particles (`.ypt`) | 1,544 dictionaries, 12,987 effects | all read, incl. 1,694 textures and 1,223 models |
| Collisions (`.ybn`) | 14,692 files, 70,454 bounds | all read (101 million triangles, 4.7 million shapes) |
| Paths (`.ynd`, `.yvr`, `.ywr`) | 9,922 files, 232,982 nodes, 1.37 million recorded points | all read (521 hours of vehicle recordings) |
| Nav meshes (`.ynv`) | 10,567 files, 18.9 million polygons | all read |
| Scripts (`.ysc`) | 1,864 scripts, 383 million instructions | all disassemble, every jump lands on an instruction |
| Scaleform movies (`.gfx`), Bink videos (`.bik`) | 1,163 movies, 415 videos | all read (29,490 exported symbols, 207 minutes of video) |
