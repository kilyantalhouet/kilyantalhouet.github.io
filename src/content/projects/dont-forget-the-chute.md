---
title: "Don't Forget the Chute: VR Game with 12,000+ Downloads"
summary: "A free VR plank-walk experience for Meta Quest, developed solo from scratch in Unity and optimized for standalone hardware. Over 12,000 downloads on SideQuest."
category: xr
secondaryCategories: [ai-software]
date: "2025-10"
status: completed
role: "Solo developer"
context: "Independent project, published on SideQuest"
tags: ["Game development", "Virtual reality", "Performance optimization", "Real-time 3D"]
tools: ["Unity", "C#", "Meta Quest"]
cover: ../../assets/projects/dont-forget-the-chute/view-from-the-plank.jpg
coverAlt: "View from the plank down onto the city streets far below, with VR controllers visible"
media:
  - type: youtube
    id: yUbDEstufTA
    title: "Don't Forget the Chute — trailer"
    caption: "Trailer."
  - type: image
    src: ../../assets/projects/dont-forget-the-chute/key-art.png
    alt: "Key art: the game title on a wooden sign with a parachute, above the city seen from the plank"
    caption: "Key art."
  - type: image
    src: ../../assets/projects/dont-forget-the-chute/elevator-view.jpg
    alt: "Elevator doors opening onto the rooftop view, with mountains in the distance"
    caption: "Arriving at the top. The distant mountains are 2D sprites rather than 3D models."
  - type: image
    src: ../../assets/projects/dont-forget-the-chute/city-buildings.jpg
    alt: "Brick buildings and skyscrapers in the game's city"
    caption: "The city environment."
  - type: image
    src: ../../assets/projects/dont-forget-the-chute/city-street.jpg
    alt: "Street-level view of shops and buildings in the game's city"
    caption: "Street-level detail."
  - type: image
    src: ../../assets/projects/dont-forget-the-chute/trial-zone.jpg
    alt: "In-game sign reading 'Forget the Chute Official Trial Zone'"
    caption: "The 'Official Trial Zone'."
links:
  - label: "Play on SideQuest"
    href: "https://sidequestvr.com/app/44733/dont-forget-the-chute"
  - label: "Trailer on YouTube"
    href: "https://youtu.be/yUbDEstufTA"
---

## Overview

*Don't Forget the Chute* is a free VR experience for Meta Quest. You ride an elevator to the top of a building, then walk a plank high above the city. Similar games exist, but they cost more and offer little replayability, so I built a free alternative as an accessible first VR experience to share with friends and family.

Players move by walking in real life or with the joysticks. The game has been downloaded **more than 12,000 times** on SideQuest.

## Built from scratch

I developed the game on my own, from scratch, in **Unity**. Third-party assets such as audio and 3D models are used under license, and I optimized them for VR (see below).

## Optimization for standalone VR

Standalone headsets have tight performance budgets, so I optimized the game to keep frame rates high:

- **Level of detail (LOD):** models switch to simpler versions as they move further from the player.
- **Billboard sprites:** distant objects are flat sprites that rotate to face the player's position.
- **Mesh merging:** combining meshes reduces the number of draw-call batches.
- **2D sprite mountains:** the distant mountains are 2D sprites instead of 3D models.
- **Asset optimization:** I reduced the triangle and vertex counts of free assets.
