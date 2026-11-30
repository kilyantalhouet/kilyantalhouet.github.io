---
title: "Embedding Information on 3D-Printed Parts with Mondrian Patterns"
summary: "My first journal article: a method for embedding machine-readable information in the first layer of FDM parts by varying the print orientation in a Mondrian-inspired grid, with a Grasshopper design configurator and a Python/OpenCV decoder."
category: ai-software
secondaryCategories: [cad-mechanical]
date: "2021-12"
status: completed
role: "First author: design configurator and decoder"
context: "METU — Ankara, Türkiye, with Ulaş Yaman"
tags: ["Additive manufacturing", "FDM", "Computer vision", "Parametric design", "Information embedding"]
tools: ["Rhino 3D", "Grasshopper", "Python", "OpenCV"]
cover: ../../assets/projects/mondrian-information-embedding/mondrian-pattern.jpg
coverAlt: "A Mondrian-style grid of rectangular cells with black borders, each filled with diagonal lines at a different angle in yellow, blue, orange or white"
media:
  - type: image
    src: ../../assets/projects/mondrian-information-embedding/configurator-and-generated-layer.jpg
    alt: "(A) A large Grasshopper node graph; (B) the generated first layer, a Mondrian-style grid of cells each filled with diagonal lines at a different angle"
    caption: "Encoding: (A) the Grasshopper design configurator, (B) the first layer it generates from the information to embed."
  - type: image
    src: ../../assets/projects/mondrian-information-embedding/printed-first-layer.jpg
    alt: "Close-up of a 3D-printed first layer with the Mondrian-style grid of differently oriented raster lines"
    caption: "The printed first layer of an FDM part."
  - type: image
    src: ../../assets/projects/mondrian-information-embedding/opencv-line-detection.jpg
    alt: "Photo of the printed layer with detected line segments drawn in blue and the measured angle (0, 36, 54, 90, 108 or 126) written on each grid cell"
    caption: "Decoding: OpenCV detects the raster lines in each cell and measures their angle."
  - type: image
    src: ../../assets/projects/mondrian-information-embedding/decoder-output.jpg
    alt: "(A) Console output showing a matrix of decoded values per grid cell; (B) a list of decoded codes; (C) line detection on another sample"
    caption: "Decoder output: (A) the value recovered for each grid cell, (B) the decoded codes, (C) detection on another sample."
links:
  - label: "Article (DOI)"
    href: "https://doi.org/10.18416/JAMTECH.2111586"
---

## Overview

This is my first journal article. After I took the additive manufacturing elective taught by Ulaş Yaman at METU, we developed a research project together.

We created a method for **embedding information on FDM (fused deposition modeling) parts**. The print orientation of the first layer changes from cell to cell, creating a grid inspired by **Piet Mondrian**. It works almost like a QR code built into the part itself.

## Encoding: a parametric design configurator

I developed a **design configurator in Rhino 3D using Grasshopper**. It takes the information to embed and generates a first layer to match, dividing it into a Mondrian-style grid where each cell's raster angle encodes a value.

## Decoding: computer vision with OpenCV

I also developed a **Python program using OpenCV** to read the code back. It detects the printed raster lines in each grid cell, measures their orientation, and converts the angles into the embedded values.

## Publication

*Embedding information on additively manufactured parts using Mondrian patterns.* K. E. Talhouet, U. Yaman. Journal of Additive Manufacturing Technologies, Vol. 1, No. 3 (2021). [doi:10.18416/JAMTECH.2111586](https://doi.org/10.18416/JAMTECH.2111586)
