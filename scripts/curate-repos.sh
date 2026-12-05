#!/usr/bin/env bash
# Point featured repositories at their portfolio pages and fill missing metadata.
# Needs an authenticated GitHub CLI: gh auth login
set -euo pipefail

S=https://rivindu02.github.io/projects
edit() { gh repo edit "rivindu02/$1" "${@:2}"; echo "updated $1"; }

edit ekf-slam-simulation        --homepage "$S/ekf-slam"
edit unitree_mujoco             --homepage "$S/unitree-go2-mujoco" \
  --add-topic ros2,mujoco,unitree-go2,lidar,kiss-icp,quadruped,robotics,simulation
edit Micromouse-Robot           --homepage "$S/micromouse"
edit shortcut-sleuth            --homepage "$S/shortcut-sleuth"
edit isaac-go2-ros2             --homepage "$S/isaac-go2-ros2" \
  --add-topic isaac-sim,isaac-lab,ros2,unitree-go2,quadruped,navigation,zed-camera,robotics,simulation
edit SLRC-2025-final-round      --homepage "$S/slrc-2025" \
  --description "PixieBots, 4th place in the university category of SLRC 2025: line and grid navigation, colour sorting and a 4-DoF arm" \
  --add-topic robotics,competition-robot,line-follower,pid-control,platformio,robotic-arm
edit boxsmith                   --homepage "$S/boxsmith"
edit noise-to-vogue             --homepage "$S/noise-to-vogue"
edit lunar-lander-rl            --homepage "$S/lunar-lander-ppo"
edit ble-imu-ekf-localization   --homepage "$S/ble-imu-ekf"
edit parameter-efficient-finetuning --homepage "$S/dora-finetuning"
edit TF-ECS                     --homepage "$S/aws-ecs-terraform"
edit zed_mapping_check \
  --description "ZED 2i mapping and relocalisation experiments: DROID-SLAM poses, voxel mapping, ACE relocalisation and Open3D" \
  --add-topic zed-camera,droid-slam,open3d,mapping,relocalization
edit rivindu02 --homepage "https://rivindu02.github.io"
