+++
title = "GTA VI"
description = "GTA VI in OpenRAGE: the map in 3D, RPF9 archives, models, textures, animations, sounds, videos and metadata. A read-only preview."
template = "gta-vi.html"

[extra]
# **bold** parts are shown in the accent colour.
eyebrow = "Read-only preview"
headline = "Explore **GTA VI**"
lead = "Open RPF9 archives like folders, search the whole game and look at what is inside, on Linux, Windows and macOS."
features_title = "What you can do"
features_intro = "Everything is read from your own copy of the game. Nothing in it is changed."
screenshots_title = "Screenshots"
screenshots_intro = "OpenRAGE showing files of GTA VI. Click a picture to enlarge it, arrow keys browse."
status_title = "At a glance"
status_intro = "What OpenRAGE reads today. Scripts (`.#script`) show their header and code listing, and as C-like code with the [GTA VI script decompiler plugin](https://openrage.dev/plugins/#example-gta-vi-scripts-as-c-like-code); texture volumes are not read yet."

# Pictures are files in static/.
[extra.hero]
image = "gta6/fly.webp"
width = 1100
height = 720
alt = "OpenRAGE flying over the map of GTA VI at dusk: villas on an island, towers across the water and the settings for the time of day"

[[extra.features]]
icon = "🗺️"
title = "The map in 3D"
text = "The whole world from afar; details load where you fly (beta)."

[[extra.features]]
icon = "🗂️"
title = "Archives"
text = "RPF9 archives, nested ones too, with folders and names."

[[extra.features]]
icon = "🚗"
title = "Models"
text = "Skeletons, textures, normal and specular maps, glTF export."

[[extra.features]]
icon = "🏃"
title = "Animations"
text = "Clips play on vehicles, weapons, props and parts of people."

[[extra.features]]
icon = "🔊"
title = "Sounds and videos"
text = "Sounds with WAV export; videos in a player of their own."

[[extra.features]]
icon = "🔎"
title = "Search"
text = "Names, hashes and full text of the whole game."

[[extra.screenshots]]
image = "gta6/map.webp"
width = 1100
height = 720
alt = "The whole map of GTA VI from afar in OpenRAGE's map window"
title = "The whole map"
caption = "every distant model in one scene"

[[extra.screenshots]]
image = "gta6/model.webp"
width = 1100
height = 760
alt = "A deer trophy prop with textures in OpenRAGE's model viewer"
title = "Model viewer"
caption = "textures, normal and specular maps"

[[extra.screenshots]]
image = "gta6/video.webp"
width = 960
height = 600
alt = "OpenRAGE's video player showing an abstract neon animation"
title = "Video player"
caption = "volume, repeat and full screen"

[[extra.formats]]
what = "Archives"
files = "`.rpf` (RPF9)"
status = "browse and extract"

[[extra.formats]]
what = "Maps"
files = "`.#map`"
status = "in 3D: a place with its surroundings, or the whole map; glTF export"

[[extra.formats]]
what = "Models"
files = "`.#dr`, `.#ft`, `.#dd`"
status = "view, export glTF"

[[extra.formats]]
what = "Animations"
files = "`.#cd`, `.#ad`; `.#pm` motions"
status = "play; motions with name and length"

[[extra.formats]]
what = "Textures"
files = "`.ttpf`, `.#td`"
status = "view, export"

[[extra.formats]]
what = "Collisions, navigation meshes"
files = "`.#bn`, `.#nv`"
status = "view in 3D"

[[extra.formats]]
what = "Metadata, game text"
files = "`.#mt`, `.#typ`, `.#ldbmt`, `.#as`, `.#ascd` and others"
status = "read as XML, search"

[[extra.formats]]
what = "Height maps and masks"
files = "`.#hdat`, `.#msk`"
status = "view as pictures, north up"

[[extra.formats]]
what = "Particles, rigs, motion matching"
files = "`.#pt`, `.#rd`, `.#mmd`, `.#fd`"
status = "list by name, with their bones"

[[extra.formats]]
what = "Ray-tracing structures"
files = "`.#bdr`, `.#bft`, `.#bdd`"
status = "open the model of the same name"

[[extra.formats]]
what = "Sounds, videos"
files = "`.awc`, `.bk2`"
status = "play; export WAV"
+++

## Setup

Choose the folder that contains `game_scarlett_master.exe` or RPF9 archives in the setup dialog, or under
**File → Switch game… → Add a game…**.

With the supported executable beside the archives, OpenRAGE reads their tables of contents with the keys in it. The
game is not started, and the keys are not stored. Without the executable, or with another build, archives are shown in
a recovery view: their files are found by their content, grouped by type and offset, and without folders.

> [!NOTE]
> OpenRAGE contains no game files and no keys, and does not help to obtain either; you need your own copy.

## The map

**World map** on the left of the window, or **Tools → Map of the game (3D)…**, shows the whole world (beta). The search index must be complete; the first time, all map
files are read, which takes a minute or two. A single `.#map` opens as XML; **Show in 3D** there puts its objects
together with those around it. Interiors are not filled yet.

**Fly (F)** flies through it: W A S D move, Q and E go down and up, Shift is faster, dragging looks around and the wheel
sets the speed. In the whole map, details are loaded where the camera is, as the game's own levels of detail tell.
**View** beside it sets the time of day, brightness, haze, the sea, the field of view and how far details reach. **Levels of detail** there can tint each model by the level it
belongs to, to see what the game would draw where.

## Names

Archives store hashes of their files' names, not the names themselves. OpenRAGE finds the names in the executable, in
the game's metadata, in the files themselves and, once the search index is built, in all the other archives. Files whose
name is not known are listed under `entries/`, with their number and hash.

### A list of more names

On its own, OpenRAGE names about a third of the files. A list of paths can name more: a text file with one path per
line (`platform:/data/…`, a path or a plain name; empty lines and lines starting with `#` are skipped). A path from the
list is only used when it matches the hash stored for a file, so a wrong line does no harm, and nothing in the game is
changed.

OpenRAGE ships no list. A contributor collected one in their repository:
[`rpf9-names.txt`](https://github.com/bosseurdinternet/openrage/blob/7d4641fd86ddda6a166fd27e377d34c293a253eb/dictionaries/rpf9-names.txt)
(about 1.7 MB). With it, the files with a name go up from about 35 % to 41 % of the game; almost all textures and most
animations get their names:

| Archive | Named without the list | With the list |
|---|---|---|
| All archives | 438,288 of 1,255,039 (34.9 %) | 514,049 (41.0 %) |
| `textures.rpf` | 3.1 % | 99.4 % |
| `anim.rpf` | 71.5 % | 90.9 % |
| `audio.rpf` | 0 % | 32.8 % |

When a GTA VI game is opened for the first time, OpenRAGE asks whether to download it. Later, use
**Settings → Behaviour**: **Download list…** fetches exactly the version linked above (checked by its SHA-256),
**Choose name list…** uses a file of your own, **Remove** goes back to OpenRAGE's own names. A list applies to archives
opened after it was chosen.

On the command line:

```
openrage gta6-names --download
openrage gta6-names --list my-names.txt
openrage gta6-names --no-list
openrage --game <GTA VI> gta6-names --count
```

`--count` shows, per archive, how many files have a name, without and with the list (`--only data.rpf` limits it,
`--json` prints JSON). The environment variable `OPENRAGE_GTA6_NAMES` takes the place of the chosen list; set to an
empty value, no list is used.

## Command line

```
openrage --game <GTA VI> ls common.rpf
openrage --game <GTA VI> index
openrage --game <GTA VI> search walk
openrage --game <GTA VI> map --render map.png
```
