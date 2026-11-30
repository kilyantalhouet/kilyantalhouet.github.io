---
title: "Extended Reality (XR) Interface for Teleoperation of Automated Vehicles"
summary: "Master's thesis at the Institut für Kraftfahrzeuge (ika), RWTH Aachen: an XR teleoperation system as a fallback for automated vehicles, with three AR/VR operator scenes built on Unity and ROS 2. Graded 1.0, with a SUS usability score of 77.9 from automotive experts."
category: robotics-automation
secondaryCategories: [xr]
date: "2025-12"
status: completed
role: "Master's thesis"
context: "Institut für Kraftfahrzeuge (ika), RWTH Aachen University"
tags: ["Teleoperation", "Automated vehicles", "ROS 2", "Augmented reality", "Virtual reality", "Usability (SUS)"]
tools: ["Unity", "C#", "Meta XR All-in-One SDK", "OpenXR", "ROS 2", "RViz", "ROS# (Siemens)", "Python", "C++", "Blender"]
featured: true
cover: ../../assets/projects/xr-teleoperation/surround-scene-still.jpg
coverAlt: "The 360° VR surround scene: a virtual vehicle cockpit around the live camera view, with an inset of the operator wearing a VR headset in a driving rig"
coverPosition: "center 20%"
---

## Overview

My master's thesis at the Institut für Kraftfahrzeuge (ika), RWTH Aachen University. I built an **extended reality (XR) teleoperation setup as a fallback mechanism for an automated vehicle**. When automation reaches its limits, a remote operator can step in through an immersive interface.

The thesis received the highest possible grade, **1.0**.

## Three operator scenes

I designed and built three XR scenes, each with a different approach to remote operation.

### 1 · AR/VR configurable panels

- A setup similar to the baseline.
- Not limited by the constraints of the physical world: panels can be configured freely.
- AR features to transition to the real world.

![The configurable panels scene: eight live camera feeds arranged as floating panels around the operator, with an instrument cluster and a parameters menu below](../../assets/projects/xr-teleoperation/configurable-panels-scene.jpg)

*Live camera feeds on freely arranged panels, with the instrument cluster and parameter controls.*

### 2 · 360° VR surround scene

- A fully immersive scene.
- Mimics the feeling of sitting in the real vehicle.
- Acts like a digital twin of the vehicle's surroundings.

<img src="/media/xr-teleoperation/surround-scene.webp" width="800" height="450" loading="lazy" decoding="async" alt="The 360° surround scene in motion: a virtual vehicle cockpit around the live 360° camera view, with seat-adjustment and sphere-radius controls, and an inset of the operator driving in a simulator rig" />

*The operator drives from a simulator rig (inset) inside a virtual cockpit wrapped around the live 360° view.*

### 3 · VR remote assistance

- Designed for remote assistance rather than direct driving.
- Similar to RViz in ROS.
- Used to understand the vehicle's surroundings.

![The remote assistance scene: a 3D model of the vehicle on a map-based 3D environment with a colored point cloud, a VR controller and a scene-switching menu](../../assets/projects/xr-teleoperation/remote-assistance-scene.png)

*Sensor point cloud and vehicle model on a 3D map, viewed from outside the vehicle, in the style of RViz.*

## System

- **Unity** with the **Meta XR All-in-One SDK** and **OpenXR** for the XR application.
- **ROS 2** for the vehicle side, with **RViz**.
- Siemens' **ROS#** library for communication between Unity and ROS, using **Python** and **C++**.
- AR and VR features for the vehicle's video streams.
- **Blender** to optimize 3D assets for real-time performance.

## Evaluation

I evaluated the system with questionnaires and a **System Usability Scale (SUS)** analysis. The initial prototype scored **77.9 out of 100** from six automotive expert users, above the commonly cited SUS average of 68.
