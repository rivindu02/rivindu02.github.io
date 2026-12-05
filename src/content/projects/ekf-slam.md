---
title: EKF-SLAM from first principles
result: Joint pose and landmark estimation cuts trajectory error from 3.233 m with wheel odometry to 0.238 m, averaged over 20 paired seeds.
summary: Landmark-based SLAM for a differential-drive robot, written as an explicit Extended Kalman Filter in NumPy, tested in six noise and failure scenarios and replayed in Gazebo with ROS 2.
category: robotics
period: 2026
role: Solo project
stack: [Python, NumPy, ROS 2, Gazebo]
metrics:
  - value: 0.238 m
    label: EKF trajectory RMSE (odometry 3.233 m)
  - value: 0.207 m
    label: final landmark map RMSE
  - value: "120"
    label: paired Monte Carlo runs over 6 scenarios
repo: https://github.com/rivindu02/ekf-slam-simulation
video:
  name: ekf-mapping
  alt: Animated EKF-SLAM run. The estimated map grows as landmarks are first seen, and revisited landmarks pull the trajectory back toward ground truth.
  webm: false
featured: true
order: 2
---

## The problem

Wheel odometry drifts without bound. A robot that sees landmarks can correct that drift, but only if it estimates its pose and the landmark map together and keeps track of how those errors are correlated.

## Approach

- Full robot and landmark covariance, with correlated initialisation when a landmark is first seen.
- Range and bearing corrections with wrapped angle innovations and Joseph-form covariance updates for numerical stability.
- Six scenarios: baseline, high sensor noise, high odometry noise, sensor dropout, no landmark reuse, and underestimated noise.
- Recorded measurements and map histories, so every figure can be regenerated from the same run.
- A Gazebo Classic and ROS 2 demo with encoder-mode odometry and RViz. The simulator pose drives the route but is never fed to the filter.

<video data-loop muted loop playsinline preload="none" poster="/media/ekf-trajectory-poster.jpg" aria-label="Ground truth, wheel odometry and EKF trajectories over two circular passes">
  <source src="/media/ekf-trajectory.webm" type="video/webm" />
  <source src="/media/ekf-trajectory.mp4" type="video/mp4" />
</video>

*Ground truth, noisy wheel odometry and the EKF estimate over two passes. Seed 7 of the recorded baseline.*

## Results

Baseline over 20 paired seeds, mean and sample standard deviation:

| Metric | Result |
| --- | ---: |
| EKF trajectory position RMSE | 0.238 +/- 0.146 m |
| Odometry trajectory position RMSE | 3.233 +/- 1.172 m |
| Final landmark map RMSE | 0.207 +/- 0.182 m |

## Limits

Ten static point landmarks with known IDs, a known start pose and a 360 degree sensor with 4.5 m range. There is no data association, occlusion or feature extraction, and a long sensor outage can leave map distortion even after the robot position recovers. The no-reuse scenario exists to show what happens without loop closure.
