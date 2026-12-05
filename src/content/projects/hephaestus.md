---
title: Hephaestus, schematic and PCB design with agents
result: A desktop schematic and PCB editor where AI agents use the same validated core as the user, through 55 MCP tools with dry runs, transactions and approval of destructive changes.
summary: Rust and egui application with an Altium-style workflow, from schematic capture to routed board and Gerber output, built so that Claude Code, Codex or a Python script can inspect and edit a design safely.
category: embedded
period: 2026
role: Voxel Labs team project
stack: [Rust, egui, MCP, Python, Gerber X2]
metrics:
  - value: '55'
    label: agent tools over MCP or a local JSON protocol
  - value: 1 nm
    label: integer geometry resolution in the design core
repo: https://github.com/voxel-labs-codebase/hephaestus
cover: ../../assets/p/hephaestus-schematic.png
coverAlt: Hephaestus schematic editor showing an NE555 LED flasher circuit, with the project tree on the left and component properties on the right.
order: 17
---

## What it does

- **Schematic editor:** library parts, wires with hot-spot snapping, automatic junctions, net labels, power ports, copy and paste, undo and redo, net highlighting.
- **PCB editor:** update from the schematic, footprint placement, interactive 45° and 90° routing with a clearance halo, vias, polygon pours, keep-outs, ratsnest and cross-selection with the schematic.
- **Engineering core:** a structured design database, netlist compiler, board connectivity, ERC and DRC, and versioned multi-file JSON projects with autosave and recovery.
- **Manufacturing output:** Gerber X2, Excellon drill files, BOM and pick-and-place.
- **Per-project component library:** symbol, footprint and 3D body per part, with part numbers and approved alternates.

## Agents

External agents connect over MCP or a local JSON protocol and call the same validated operations as the interface. Changes can run as dry runs or transactions, destructive edits wait for approval, and every change is kept in a history with structured errors.
