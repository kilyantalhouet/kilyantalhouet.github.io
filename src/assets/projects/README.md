# Project images

One folder per project. Each folder name matches the project's Markdown file and URL:

| Folder                           | Project page                               |
| -------------------------------- | ------------------------------------------ |
| `hackastone-agentic-ai-teaching/`| /projects/hackastone-agentic-ai-teaching   |
| `xr-teleoperation/`              | /projects/xr-teleoperation                 |
| `vrs-hackathon-haptic-gloves/`   | /projects/vrs-hackathon-haptic-gloves      |
| `dont-forget-the-chute/`         | /projects/dont-forget-the-chute            |
| `3dih-hackathon-chocolate-maze/` | /projects/3dih-hackathon-chocolate-maze    |
| `vr-additive-manufacturing/`     | /projects/vr-additive-manufacturing        |
| `front-hood-standardisation/`    | /projects/front-hood-standardisation       |
| `mondrian-information-embedding/`| /projects/mondrian-information-embedding   |
| `levelling-targeting-platform/`  | /projects/levelling-targeting-platform     |
| `radicup/`                       | /projects/radicup                          |

Drop images (JPG/PNG/WebP, ideally ≥1600px wide) into the folder. Then reference them in the
project's `cover:` or `media:` list in `src/content/projects/<name>.md`. They are resized and
converted to WebP automatically at build time.

Projects are listed newest first by their `date`. Videos go in `public/media/<name>/` and 3D
models in `public/models/`.
