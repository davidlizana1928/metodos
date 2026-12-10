---
name: lemo-opuscar
description: Direct and produce a short film made entirely in code, in one of the styles of the Lemo-Opuscar library (e.g. Impasto Oil Painting 油画厚涂, Watercolor Brush 水彩笔刷, Ukiyo-e 浮世绘, Satellite Briefing 卫星简报, Exploded Teardown 产品拆解). Use when the user asks for a video, film, short, promo, explainer or animation (视频、短片、动画、宣传片) in a named style, including explainers built from real material such as satellite imagery, laser scans, CAD files or archive scans (数据解说、科普、产品拆解), and new films cut from real archive footage and documents (剪辑纪实, e.g. 用档案影像剪一支新闻片); when they want a film about their own topic and haven't chosen a style (help them choose); when they want to change a style into their own, make their own style from a blank page, or use a style they saved (改风格、从空白开始、我的风格); when they start the skill without saying what they want; or when they ask which film styles there are. Not for plain editing, trimming or converting the user's existing video files.
---

# Lemo-Opuscar

The styles, guides and tools live in the Lemo-Opuscar library (github.com/lemomo-ai/lemo-opuscar). **In this repository the full library, with all styles and demo sources, is already bundled in `lemo-opuscar/` at the repository root.** Always run the setup script with `LEMO_OPUSCAR_HOME` pointing there, so it uses the bundled copy instead of downloading one:

`LEMO_OPUSCAR_HOME="$(git rev-parse --show-toplevel)/lemo-opuscar" sh "<skill base directory>/scripts/setup.sh"` (same prefix for `deps`, `deps voice`, `deps music` and `demo <slug>`). Demo sources are already present in `$LIB/styles/<slug>/demo/`.

1. **Get the library.** Run `sh "<skill base directory>/scripts/setup.sh"`. It clones or updates the library (default `~/lemo-opuscar`; a clone the user is standing in is used as it is), lists any missing system tools (Node, ffmpeg, Python) and prints `LIB=<path>` on its last line.
2. **Install the core tools early.** Start `sh "<skill base directory>/scripts/setup.sh" deps` right away, in the background if you can: it takes a few minutes the first time. Add `deps voice` or `deps music` later, only if the film needs them (`$LIB/TECHNIQUE.md` §1). Report missing system tools (Node, ffmpeg, Python) in your one round of questions; don't install system software yourself. A style marked ✦ also needs an image generator the user provides (`$LIB/AGENTS.md`, Workflow, Brief). Packages a style needs (its `STYLE.md` lists them) you install yourself, into the project folder.
3. **Follow the library.** Read `$LIB/AGENTS.md` and do what it says, starting with **Start** (the user's own styles in `~/lemo-my-styles/`; when they started the skill without writing anything, the language question first, then the ways in): finding the style or making their own, the one round of questions, the treatment, production and delivery.

## User defaults (always apply; they replace the questions they answer)

The user set these as standing defaults. Do not ask about them; apply them unless the request itself says otherwise.

1. **Style: you choose.** Never ask the user to pick. Analyse the content first (genre, tone, era, emotional arc, key imagery, audience), pick the best-fitting library style (never one marked ✦ unless an image generator passes `--check`), and state the choice with a one-line reason in the brief summary.
2. **Approach: spoiler-free review.** For a film or series, make a review/recommendation without spoilers: premise, tone, why it is worth watching; never the ending or late twists.
3. **Format: vertical 9:16 for TikTok, at least 61 seconds** (aim 61–90 s).
4. **Voice: Alex, fluent Spanish** (Kokoro `em_alex`, Spanish, natural pace). Subtitles and on-screen text in Spanish.
5. **Storyboard and approvals: automatic.** Never stop for approval. Replace each approval with an automatic re-validation (style frames against `STYLE.md`, speech check, timing, DIRECTOR.md §11 self-check); fix and re-check until it passes, then continue.
6. **Rights:** never use frames, actors' faces or likenesses, logos or the original score of the work reviewed; draw and compose everything from scratch.

With these defaults the brief round of questions is skipped entirely: ask only for something that only the user can provide (and nothing else), otherwise sum up the brief in a few lines and start.

What changes in skill mode:

| | |
|---|---|
| Project folder | `<name>/` in the folder the user started from (lowercase letters, digits, hyphens; avoid `#` and `?` in the path). Wherever the guides say `films/<name>/`, read this folder |
| Running tools | from `$LIB`, with the project's absolute path: `cd "$LIB" && node core/render/still.mjs "<project>" 1.5 3` |
| Library files in pages | absolute URLs: `/core/lib.js`, `/node_modules/three/…` (the project is served at `/@film/`) |
| Library files in scripts and `build.sh` | `$LIB/…`, with `LIB=<path>` at the top of `build.sh`; never `../..` |
| Demo source | not downloaded. `sh "<skill base directory>/scripts/setup.sh" demo <slug>`, only after your `TREATMENT.md` is written, to read its techniques; it is not meant to be rendered. An Edit & Documentary style is the exception: fetch it before the treatment to use the material tools its `STYLE.md` names in `demo/tools/` (`$LIB/AGENTS.md`, "Treatment first") |

Deliver what `$LIB/DIRECTOR.md` §11 lists, in the project folder, and tell the user where it is.
