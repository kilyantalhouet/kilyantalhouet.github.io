---
title: "VRombone: Haptic VR Rhythm Game — 1st Place, VR Summit Hackathon 2025"
summary: "A weekend hackathon build at Ruhr University Bochum: a VR rhythm game played on a virtual trombone with SenseGlove force-feedback gloves. We replaced the gloves' physics-based interaction with a math-driven, vector-based system, and won first place."
category: xr
date: "2025-10"
status: completed
role: "Haptic glove development and jury presentation"
context: "VR Summit 2025 Hackathon, Ruhr University Bochum"
tags: ["Haptics", "Force feedback", "Hackathon", "Rhythm game", "Vector math"]
tools: ["Unity", "C#", "SenseGlove"]
featured: true
cover: ../../assets/projects/vrs-hackathon-haptic-gloves/winning-team.jpg
coverAlt: "Team VRombone celebrating first place on stage at the VR Summit 2025 Hackathon"
coverPosition: "center 40%"
media:
  - type: image
    src: ../../assets/projects/vrs-hackathon-haptic-gloves/team-development.jpg
    alt: "The team working on laptops running Unity, with a VR headset and haptic glove on the table"
    caption: "Building VRombone over the hackathon weekend."
  - type: image
    src: ../../assets/projects/vrs-hackathon-haptic-gloves/virtual-hand.png
    alt: "Virtual hand model driven by the haptic glove"
    caption: "The virtual hand driven by the SenseGlove."
links:
  - label: "VR Summit 2025 Hackathon"
    href: "https://vrs.ruhr-uni-bochum.de/hackathon-2025/"
---

## Overview

Our team, **VRombone**, took **first place** at the VR Summit 2025 Hackathon at Ruhr University Bochum.

Over an intense weekend, we built VRombone: a musical VR rhythm game inspired by Beat Saber, with a twist. Instead of slicing blocks, players use a **virtual trombone** to aim at and play incoming notes.

## Haptics

We used **SenseGlove** haptic gloves. Through force feedback, the trombone's "keys" give physical sensations that correspond to the notes being played.

## Improving the glove implementation

One of the judging criteria was to improve the current glove implementation. We replaced the gloves' **physics-based interaction logic with a fully math-driven, vector-based system**. This:

- bypassed physics instability entirely, removing bottlenecks,
- gave us **deterministic behavior**, and
- enabled the smooth, precise haptic responses a musical instrument needs.

We spent 30.5 hours coding in Unity C# over the weekend.

## My role

I helped develop the **haptic glove side** of the game and **presented the project to the jury**.

## Team

Most of us met for the first time that weekend. Hendrik Kolassa came up with the math-driven approach, and Constantin Sinaschuk pulled an all-nighter on the gameplay.
