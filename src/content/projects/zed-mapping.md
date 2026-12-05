---
title: ZED 2i mapping and relocalisation check
result: A standalone pipeline to test DovSG-style mapping on a ZED 2i recording, with written pass criteria for every stage. Not yet run end to end.
summary: DROID-SLAM poses, floor alignment, a fused 1 cm voxel map, an ACE scene-coordinate model for relocalisation and coloured ICP refinement, kept separate from the main scene-graph code.
category: perception
period: 2026
role: Solo, mapping check for the final-year project
stack: [Python, ZED SDK, DROID-SLAM, ACE, Open3D]
repo: https://github.com/rivindu02/zed_mapping_check
partOf: scene-graph-navigation
order: 35
---

Each stage is a script, and each has a pass condition written down before any run:

| Check | Pass |
| --- | --- |
| DROID-SLAM | one pose per frame, no NaN |
| Trajectory against ZED tracking | ATE RMSE under 5 cm |
| Floor alignment | floor height spread under 2 cm |
| Fused map | single-layer walls, loop closes near the start |
| ACE relocalisation | 80 to 90 percent of held-out frames within 5 cm and 5 degrees |
| Coloured ICP | median error no worse than ACE alone |

**Status:** the scripts pass a syntax check but have not run end to end. They need a CUDA machine with the ZED SDK, DROID-SLAM and the DovSG checkpoints.

**Known limits:** ZED depth is noisier than RealSense at edges; DROID-SLAM uses only the left image; ZED tracking is a reference, not ground truth; and held-out ACE frames come from the same recording, so the score measures interpolation, not relocalisation after the scene changes.
