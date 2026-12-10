---
title: Unitree Go2 in Isaac Sim with ROS 2
result: The simulation testbed for our final-year project, with ZED 2i camera and depth sensing, A* waypoint following and a synthetic dataset recorder.
summary: Isaac Sim 4.5 and Isaac Lab 2.1 Go2 simulation with a ROS 2 Humble interface, extended for scene-graph navigation experiments.
category: robotics
period: 2026
role: Extended a public Go2 simulation for our project
stack: [Isaac Sim 4.5, Isaac Lab, ROS 2 Humble, rclpy, tf2, Docker, Foxglove, ZED 2i]
metrics:
  - value: 400 Hz
    label: simulated ZED 2i IMU, 50 Hz odometry and tf2, 15 Hz LiDAR
  - value: 10-15 s to live
    label: remote Foxglove lag before and after the lightweight topics
  - value: 18 tests
    label: pytest cases for the waypoint follower and object mover
repo: https://github.com/rivindu02/isaac-go2-ros2
cover: ../../assets/p/fyp-nav-warehouse-map.jpg
coverAlt: Left, the Go2's ZED 2i view in the Isaac Sim warehouse. Right, the 5 cm voxel map built from the run, 448,472 occupied voxels.
featured: true
partOf: scene-graph-navigation
order: 6
---

## What it is

A Unitree Go2 quadruped in Isaac Sim, driven through ROS 2, used to test navigation for the scene-graph project before running on the real robot. It builds on [Zhefan Xu's isaac-go2-ros2](https://github.com/Zhefan-Xu/isaac-go2-ros2). The clip at the end of this page is that project's demo; my own runs are the mapping above and the navigation results on the [project page](/projects/scene-graph-navigation).

## What I added

- Upgrade to Isaac Sim 4.5 and Isaac Lab 2.1.
- A simulated ZED 2i stereo camera and IMU with the physical camera's factory calibration, so models move from simulation to the real robot without retuning.
- A* planning on an occupancy grid sliced from the 3D voxel map, with obstacles inflated by the robot radius.
- A ROS 2 (rclpy) waypoint follower: rotate, then drive, with PID control on odometry, publishing to `/cmd_vel`. It was the first navigation test; the project now navigates with Nav2.
- Static tf2 transforms for the base, LiDAR, ZED 2i camera and IMU frames, and `/clock` so every node runs with `use_sim_time`.
- A synthetic dataset recorder for RGB-D sequences used by the perception pipeline. It joins streams by timestamp, because the simulator runs at a real-time factor of only 0.06 to 0.4.
- An object mover for dynamic scenes: it moves boxes, pallets or the forklift on command, checks the new place with PhysX overlap tests, and logs before and after poses as ground truth for scene-graph updates.

## Running Isaac Sim on a remote GPU

Isaac Sim needs far more GPU than a laptop has. It runs headless in Docker on the department server, with Isaac Sim 4.5, Isaac Lab 2.1 and ROS 2 Humble in one container, and only the visualisation reaches my laptop, over a private Tailscale network with no public ports.

![Remote setup: the Isaac Sim container publishes Go2, ZED 2i and IMU topics over local DDS; foxglove_bridge and a JPEG image_transport node serve them over Tailscale to Foxglove on a laptop](../../assets/p/isaac-remote.svg)

| Problem | Cause | Fix |
| --- | --- | --- |
| Physics ran, but the WebRTC stream showed the robot frozen at spawn and ignored the keyboard | A hard-coded windowed UI profile on a display-less server, and a keyboard handler that needs OS window focus, which WebRTC cannot give | Drive the robot with standard ROS 2 teleoperation instead of the UI |
| Warehouse and office scenes loaded as empty worlds | The container could not fetch assets from NVIDIA's cloud | Mount the asset packs locally and run fully offline |
| Foxglove froze over the VPN | Raw camera frames of about 6 MB flooded the link | An `image_transport` node compresses the feed to JPEG |
| Random `CUDA error: an illegal memory access` crashes | A 400 Hz ROS timer thread read IMU tensors on the GPU while the physics step wrote them | Publish the IMU inside the synchronous simulation step instead of from a timer |
| The moved forklift stayed solid at its old place | PhysX kept the robot's contacts at the old pose | Switch the moved prims off for one step and on again, so PhysX rebuilds their collision |
| Holes in RGB and depth in front of the robot | The ZED used USD's default 1 m near plane | Set the clipping range to 0.05 m to 1000 m |

## Environments

- **Warehouse and office:** the stock scenes, now loading offline, used for the navigation runs on the [project page](/projects/scene-graph-navigation).
- **3RScan:** I converted real-world `.obj` RGB-D scans to `.usd` and generated collision geometry so the Go2 walks on the scanned floors instead of falling through them. Without bounding boxes in tight hallways, the scans' jagged edges and missing ceilings made walking and visuals poor, so the project moved to the more complete Replica scenes.
- **Replica:** added with a teammate, who aligned the scans with the simulator. The Go2 now walks inside the same room scans our scene graphs are built from, so a target in the graph is a real place in the simulator. Both the walk to a painting and the exploration run on the [project page](/projects/scene-graph-navigation#inside-a-replica-scan) use it.

<video data-loop muted loop playsinline preload="none" poster="/media/isaac-demo2-poster.jpg" aria-label="Upstream demo from Zhefan Xu's isaac-go2-ros2: a second Go2 run in Isaac Sim">
  <source src="/media/isaac-demo2.mp4" type="video/mp4" />
</video>
