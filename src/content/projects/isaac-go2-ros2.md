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
- ZED 2i camera and depth sensing to match the real robot's sensor.
- A* planning on an occupancy grid sliced from the 3D voxel map, with obstacles inflated by the robot radius.
- A ROS 2 (rclpy) waypoint follower: rotate, then drive, with PID control on odometry, publishing to `/cmd_vel`.
- A synthetic dataset recorder for RGB-D sequences used by the perception pipeline.

<video data-loop muted loop playsinline preload="none" poster="/media/isaac-demo2-poster.jpg" aria-label="Second Go2 Isaac Sim demonstration">
  <source src="/media/isaac-demo2.mp4" type="video/mp4" />
</video>
