# OpenCode Space Station
Watch your OpenCode V2 agents as satellites around a 3D space station.

    node server.js --demo --lang tr     # sample data
    node server.js --lang en            # live OpenCode

Options: `--lang` tr, en, zh, hi, es, fr, ar, bn, pt, ru · `--port` (4777) · `--url` · `--password` · `--demo`

The URL and password are read from `opencode service status` and `opencode service get password`.
Requires Node.js 18+. Three.js loads from cdnjs, so the browser needs internet access.
Status: early version; live mode has not yet been tested against a real OpenCode install.

<img width="1919" height="910" alt="Ekran görüntüsü 2027-01-01 012226" src="https://github.com/user-attachments/assets/67955729-3099-4d26-85a8-056d9b13c414" />

