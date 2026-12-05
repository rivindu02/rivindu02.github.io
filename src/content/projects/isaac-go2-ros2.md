---
title: Unitree Go2 in Isaac Sim with ROS 2
result: The simulation testbed for our final-year project, with ZED 2i camera and depth sensing, A* waypoint following and a synthetic dataset recorder.
summary: Isaac Sim 4.5 and Isaac Lab 2.1 Go2 simulation with a ROS 2 Humble interface, extended for scene-graph navigation experiments.
category: robotics
period: 2026
role: Extended a public Go2 simulation for our project
stack: [Isaac Sim 4.5, Isaac Lab, ROS 2 Humble, Python, ZED 2i]
repo: https://github.com/rivindu02/isaac-go2-ros2
video:
  name: isaac-demo1
  alt: Unitree Go2 walking through an Isaac Sim environment under ROS 2 control.
  webm: false
featured: true
partOf: scene-graph-navigation
order: 6
---

## What it is

A Unitree Go2 quadruped in Isaac Sim, driven through ROS 2, used to test navigation for the scene-graph project before running on the real robot. It builds on [Zhefan Xu's isaac-go2-ros2](https://github.com/Zhefan-Xu/isaac-go2-ros2).

## What I added

- Upgrade to Isaac Sim 4.5 and Isaac Lab 2.1.
- A simulated ZED 2i stereo camera and IMU with the physical camera's factory calibration, so models move from simulation to the real robot without retuning.
- A* planning on an occupancy grid sliced from the 3D voxel map, with obstacles inflated by the robot radius.
- A ROS 2 (rclpy) waypoint follower: rotate, then drive, with PID control on odometry, publishing to `/cmd_vel`.
- A synthetic dataset recorder for RGB-D sequences used by the perception pipeline.

## Running Isaac Sim on a remote GPU

Isaac Sim needs far more GPU than a laptop has. It runs headless in Docker on the department server, with Isaac Sim 4.5, Isaac Lab 2.1 and ROS 2 Humble in one container, and only the visualisation reaches my laptop, over a private Tailscale network with no public ports.

![Remote setup: the Isaac Sim container publishes Go2, ZED 2i and IMU topics over local DDS; foxglove_bridge and a JPEG image_transport node serve them over Tailscale to Foxglove on a laptop](../../assets/p/isaac-remote.svg)

| Problem | Cause | Fix |
| --- | --- | --- |
| Physics ran, but the WebRTC stream showed the robot frozen at spawn and ignored the keyboard | A hard-coded windowed UI profile on a display-less server, and a keyboard handler that needs OS window focus, which WebRTC cannot give | Drive the robot with standard ROS 2 teleoperation instead of the UI |
| Warehouse and office scenes loaded as empty worlds | The container could not fetch assets from NVIDIA's cloud | Mount the asset packs locally and run fully offline |
| Foxglove froze over the VPN | Raw camera frames of about 6 MB flooded the link | An `image_transport` node compresses the feed to JPEG |

## Environments

- **Warehouse and office:** the stock scenes, now loading offline, used for the navigation runs on the [project page](/projects/scene-graph-navigation).
- **3RScan:** I converted real-world `.obj` RGB-D scans to `.usd` and generated collision geometry so the Go2 walks on the scanned floors instead of falling through them. Without bounding boxes in tight hallways, the scans' jagged edges and missing ceilings made walking and visuals poor, so the next step is the more complete Replica scenes.

<video data-loop muted loop playsinline preload="none" poster="/media/isaac-demo2-poster.jpg" aria-label="Second Go2 Isaac Sim demonstration">
  <source src="/media/isaac-demo2.mp4" type="video/mp4" />
</video>
