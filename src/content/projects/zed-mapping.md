---
title: ZED 2i mapping and relocalisation check
result: DovSG's mapping and relocalisation stages run on our own ZED 2i recordings, from a Jetson Nano capture to a 1 cm voxel map and ACE, LightGlue and coloured ICP relocalisation.
summary: A check that the DovSG mapping idea holds on our camera, not only on DovSG's RealSense data. Same stages as DovSG, run outside it, with no DovSG file changed.
category: perception
period: 2026
role: Solo, mapping check for the final-year project
stack: [Python, ZED SDK 5.5, Jetson Nano, DROID-SLAM, ACE, LightGlue, Open3D]
repo: https://github.com/rivindu02/zed_mapping_check
video:
  name: myroom-voxel-map
  alt: Fly-through of the 1 cm voxel map of my own room, 79,164 voxels, built from a ZED 2i recording captured on a Jetson Nano.
  webm: false
partOf: scene-graph-navigation
order: 35
---

## Capture

![Capture setup: ZED 2i over USB 3 to a Jetson Nano recording HD720 at 30 fps; the .svo2 file goes to the department server for neural depth and ZED reference poses](../../assets/p/zed-capture.svg)

The Jetson Nano only records. The server computes neural depth with ZED SDK 5.5, and ZED's own tracking poses are kept only as a reference for trajectory error. Streaming live over RTP instead of recording is the next step.

## Pipeline

![Pipeline: SVO2 to RGB, depth and ZED poses, DROID-SLAM poses, floor alignment, then a 1 cm voxel map on one branch and ACE training and relocalisation of held-out frames on the other](../../assets/p/zed-pipeline.svg)

- **Poses:** DROID-SLAM in RGB-D mode, then the floor is fitted and moved to z = 0.
- **Map:** frames fused into a 1 cm voxel map.
- **Relocalisation:** ACE is trained on 90% of the frames. Each held-out frame gets a coarse ACE pose, LightGlue matches against the nearest stored view, and coloured ICP refines it behind a 3 cm and 3 degree gate.
- **Test scenes:** Replica room0 (perfect data), the Stereolabs wall demo, and my own room recorded with our ZED 2i.

<video data-loop muted loop playsinline preload="none" poster="/media/replica-voxel-map-poster.jpg" aria-label="Replica room0 fused into a voxel map of 71,379 voxels, with the DROID-SLAM trajectory, camera frustums and the reference trajectory drawn in">
  <source src="/media/replica-voxel-map.mp4" type="video/mp4" />
</video>

*Replica room0, the perfect-data check: 71,379 voxels, with the estimated trajectory (green start, red end) over the reference.*

The same relocalisation chain, ACE then LightGlue then coloured ICP, is what the team's dynamic updates use to place a new frame before deleting voxels of objects that were taken away.

## Pass criteria


Each stage has a pass condition written down before any run:

| Check | Pass |
| --- | --- |
| DROID-SLAM | one pose per frame, no NaN |
| Trajectory against ZED tracking | ATE RMSE under 5 cm |
| Floor alignment | floor height spread under 2 cm |
| Fused map | single-layer walls, loop closes near the start |
| ACE relocalisation | 80 to 90 percent of held-out frames within 5 cm and 5 degrees |
| Coloured ICP | median error no worse than ACE alone |

**Known limits:** ZED depth is noisier than RealSense at edges; DROID-SLAM uses only the left image; ZED tracking is a reference, not ground truth; and held-out ACE frames come from the same recording, so the score measures interpolation, not relocalisation after the scene changes.
