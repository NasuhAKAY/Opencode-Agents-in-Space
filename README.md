# OpenCode Space Station
Watch your OpenCode V2 agents as satellites around a 3D space station.

    node server.js --demo --lang tr     # sample data
    node server.js --lang en            # live OpenCode

Options: `--lang` tr, en, zh, hi, es, fr, ar, bn, pt, ru · `--port` (4777) · `--url` · `--password` · `--demo`

The URL and password are read from `opencode service status` and `opencode service get password`.
Requires Node.js 18+. Three.js loads from cdnjs, so the browser needs internet access.
Status: early version; live mode has not yet been tested against a real OpenCode install.

<img width="1600" height="850" alt="s" src="https://github.com/user-attachments/assets/aea18a3a-b40a-4a32-b433-ef96b0ff2684" />


