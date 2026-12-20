"""Regenerate the panorama. Run with uv run --with numpy --with pillow this-file --font path.ttf."""

import argparse
import os
from pathlib import Path
import runpy
import subprocess
import tempfile

import numpy as np
from PIL import Image

SOURCE_COMMIT = "e59f01de34304248cc896ff2ee56d474af8ccb38"
SOURCE_URL = f"https://raw.githubusercontent.com/sapozhkov/ascii-lab-public/{SOURCE_COMMIT}/01-clownfish/clownfish.py"
COLUMNS, FPS, SECONDS = 640, 30, 22


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--font", required=True, help="Monospace TTF used for the character atlas"
    )
    parser.add_argument(
        "--output", type=Path, default=Path("public/clownfish/panorama")
    )
    parser.add_argument(
        "--seconds", type=int, choices=range(1, SECONDS + 1), default=SECONDS
    )
    args = parser.parse_args()
    os.environ["ASCII_LAB_FONT"] = args.font
    args.output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as work:
        source = subprocess.check_output(["curl", "-fsSL", SOURCE_URL], text=True)
        # Preserve the composition used by the portfolio, with a wider world-space floor.
        source = source.replace("v[:, 0] - centre[0]", "v[:, 0] - 0.32 * centre[0]")
        source = source.replace("np.arange(-34, 35)", "np.arange(-100, 101)")
        anchor = "    draw_arms(chars, ink, zbuf, (view(arms[0]),) + arms[1:], project)"
        assert source.count(anchor) == 1
        source = source.replace(
            anchor,
            anchor
            + """
    # Distant anemones share the original material and camera projection.
    for plant_centre, size, turn in [((-4.5, -1.35, 1.7), 0.42, 0.6), ((4.8, -1.35, 1.5), 0.46, -0.8)]:
        points = rot_y((arms[0] - np.array(LAYOUT_WEED)) * size, turn) + np.array(plant_centre)
        draw_arms(chars, ink, zbuf, (view(points),) + arms[1:], project)
""",
        )
        file = Path(work) / "clownfish.py"
        file.write_text(source)
        scene = runpy.run_path(str(file))
        globals_ = scene["grid"].__globals__
        globals_.update(COLS=COLUMNS, W=COLUMNS * 12)
        # Extend the original rocks and branching corals into the panoramic margins.
        globals_["ROCKS"].extend(
            [(-6.2, 1.4, 1.2, 0.5, 0.8, 9), (6.7, 2.1, 1.1, 0.6, 0.9, 10)]
        )
        globals_["ROCK_POINTS"] = [
            np.concatenate([a, b]) for a, b in zip(scene["rocks"](), scene["foot"]())
        ]
        globals_["CORALS"].extend(
            [
                (-5.8, -1.42, 0.7, 0.32, scene["rgb"](180, 100, 145), 41),
                (6.1, -1.42, 0.9, 0.34, scene["rgb"](90, 180, 175), 43),
            ]
        )
        atlas = scene["make_atlas"]()
        Image.fromarray(
            (atlas.transpose(1, 0, 2).reshape(18, -1) * 255).astype("uint8")
        ).save(args.output / "glyphs.png")
        for second in range(args.seconds):
            frames = []
            for index in range(FPS):
                chars, ink = scene["grid"](second + index / FPS, 72)
                chars, ink = chars[2:66], ink[2:66]
                r, g, b = np.moveaxis(
                    np.rint(ink.clip(0, 1) * [31, 63, 31]).astype("uint16"), -1, 0
                )
                color = (r << 11) | (g << 5) | b
                frames.append(
                    np.stack((chars, color >> 8, color & 255), axis=-1).astype("uint8")
                )
            Image.fromarray(np.concatenate(frames)).save(
                args.output / f"{second}.webp", lossless=True, method=6
            )
            print(f"Rendered {second + 1}/{args.seconds}", flush=True)


if __name__ == "__main__":
    main()
