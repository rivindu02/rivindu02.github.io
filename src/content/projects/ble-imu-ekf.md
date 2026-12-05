---
title: BLE and IMU EKF localisation
result: A four-state EKF fusing simulated BLE RSSI, gyro and wheel odometry for indoor positioning, tested on ten sensor scenarios and replayed in Gazebo.
summary: Estimates position, heading and gyro bias in a surveyed beacon map, with per-beacon calibration and NIS gating.
category: robotics
period: 2026
role: Solo project
stack: [Python, EKF, ROS 2, Gazebo]
repo: https://github.com/rivindu02/ble-imu-ekf-localization
video:
  name: ble-loc
  alt: Truth, wheel odometry and EKF estimate on a recorded synthetic route; odometry drifts while the fused estimate stays close.
order: 14
---

- State `[x, y, yaw, gyro_bias]` with analytic Jacobians for wheel-speed and gyro prediction.
- Direct RSSI correction with per-beacon calibration, NIS gating and Joseph covariance updates.
- Six baselines, ten sensor scenarios and four routes, with deterministic logs and causal replay.
- Simulation only: radio observations are generated RSSI values, not received packets.
