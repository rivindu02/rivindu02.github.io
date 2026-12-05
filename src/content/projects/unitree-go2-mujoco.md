---
title: Unitree Go2 in MuJoCo with a ROS 2 sensor bridge
result: A C++ bridge that publishes a 4,000-ray LiDAR, IMU and simulation clock from MuJoCo, so a stock ROS 2 stack can teleoperate the Go2 and map with KISS-ICP.
summary: Fork of Unitree's MuJoCo simulator that adds the ROS 2 interface the upstream project lacks, so the final-year project's ROS 2 stack can run against a simulated Go2. Verified end to end with teleoperation and 3D mapping in RViz.
category: robotics
period: 2026
role: Solo fork
stack: [C++, rclcpp, ROS 2 Humble, ament_cmake, MuJoCo, KISS-ICP, RViz]
metrics:
  - value: "4,000"
    label: simulated LiDAR rays per scan
  - value: 10 Hz
    label: point-cloud rate on /lidar_points
repo: https://github.com/rivindu02/unitree_mujoco
cover: ../../assets/p/mujoco-bridge.svg
coverAlt: Data flow of the bridge. MuJoCo publishes LiDAR points, IMU and clock to ROS 2; KISS-ICP builds a map shown in RViz; teleoperation sends velocity commands on cmd_vel.
featured: true
partOf: scene-graph-navigation
order: 3
---

## The problem

Unitree's MuJoCo simulator speaks the Unitree SDK, not ROS 2. That makes it a good place to test a locomotion controller and a poor place to test anything above it: mapping, localisation, navigation.

## What I added

- `geometry_msgs/Twist` on `/cmd_vel` for teleoperation.
- A simulated 4,000-ray LiDAR published as `sensor_msgs/PointCloud2` on `/lidar_points`.
- IMU orientation on `/imu/data` and simulation time on `/clock`, so downstream nodes run on sim time. Every message is stamped from `mjData->time`, not the wall clock.
- The bridge is an `rclcpp` node built into the simulator with `ament_cmake`, stepped from the physics loop rather than from its own timer, so sensor data never runs ahead of physics.
- A launch file, `custom_kiss.launch.py`, that starts KISS-ICP odometry and mapping with simulated time enabled.


## Notes

A compatible Go2 controller is supplied separately; the fork does not redistribute controller weights or SDK binaries, and keeps the upstream BSD 3-Clause licence.
