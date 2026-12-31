<div align="center">

# 🚀 Opencode Agents in Space

**Watch your OpenCode agents work from orbit.**

![License](https://img.shields.io/badge/license-MIT-blue) ![Node](https://img.shields.io/badge/node-18%2B-green) ![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

![Demo](docs/demo.gif)

</div>

## Try it in one command

    npx github:NasuhAKAY/opencode-agents-in-space --demo

Then open http://127.0.0.1:4777. Drop `--demo` to watch your own sessions.

## Features
- 🛰️ Every agent is a satellite, with live token streams to the station
- 🌍 NASA's ISS model orbiting a real-imagery Earth, with Moon and Milky Way
- 📊 Event log, hourly tokens, cache hit, activity heat, cost
- 🌐 10 languages: `--lang tr|en|zh|hi|es|fr|ar|bn|pt|ru`
- 🔒 Runs on localhost, only reads from OpenCode

## Options
`--lang` · `--port` (4777) · `--url` · `--password` · `--demo`

Requires Node.js 18+ and OpenCode V2. Everything is bundled, no CDN needed. Problems with live data? Run with `--debug` and attach `debug.log` (remove private content first).

## Credits
- ISS model: [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources)
- Earth and night sky images: from [three-globe](https://github.com/vasturiano/three-globe) examples
- Cloud and moon textures, loaders: [three.js](https://github.com/mrdoob/three.js)

This project is not affiliated with or endorsed by NASA or OpenCode.

## Contributing
Issues and pull requests are welcome: new themes, languages and agent animations.

If you enjoy it, a ⭐ helps others find it.

