export const site = {
  name: 'Rivindu Kumarage',
  fullName: 'Rivindu Vinsara Kumarage',
  title: 'Rivindu Kumarage | Robotics software engineer',
  description:
    'Robotics software engineer working on ROS 2, SLAM, perception and 3D scene graphs for legged robots. Electronic and Telecommunication Engineering, University of Moratuwa.',
  url: 'https://rivindu02.github.io',
  email: 'kumaragerivindu@gmail.com',
  github: 'https://github.com/rivindu02',
  linkedin: 'https://www.linkedin.com/in/rivindu-kumarage',
  cv: '/cv/Rivindu_Kumarage_CV.pdf',
};

export const categories = {
  robotics: 'Robotics',
  perception: 'Perception and ML',
  embedded: 'Embedded and hardware',
  cloud: 'Cloud and backend',
} as const;

export const experience = [
  {
    org: 'University of Moratuwa',
    role: 'Final-year project, team of four',
    period: '2026 - present',
    points: [
      'Dynamic 3D scene-graph navigation for a Unitree Go2.',
      'I own object relations: geometric rules, relation updates between visits, and the 3RScan, Replica and Infinigen evaluations.',
      'Navigation from the scene graph: an A* planner and ROS 2 waypoint follower as the first test, then Nav2 driven by scene_graph_nav, a C++ rclcpp node that turns scene-graph targets into Nav2 NavigateToPose goals, with tf2, stale-object resends, 17 gtests, a launch test and colcon CI.',
      'Built the Isaac Sim Go2 testbed: ZED 2i and IMU sensors, tf2 frames, sim-time logging, a dynamic-object mover and remote access over Tailscale.',
    ],
  },
  {
    org: 'Yaala Labs',
    role: 'Software engineering intern',
    period: 'Nov 2025 - May 2026',
    points: [
      'Shipped backend services in TypeScript and Java for a live production fintech platform, through code review and end-to-end tests.',
      'Led the move from Auth0 to self-hosted Keycloak on Kubernetes in AWS: OIDC login with PKCE, JWT validation in AWS Lambda authorizers, and a feature flag so deployments could switch providers during the transition.',
      'Containerised and deployed services with Docker, Podman and Kubernetes on AWS, and connected Vert.x services through a Hazelcast cluster and event bus.',
    ],
  },
];

export const skills = [
  {
    group: 'Robotics',
    items: ['ROS 2 Humble (rclcpp, rclpy, tf2, actions)', 'Nav2', 'gtest / launch_testing / colcon', 'Isaac Sim', 'MuJoCo', 'Gazebo', 'EKF / SLAM', 'KISS-ICP', 'RTAB-Map', 'URDF / xacro'],
  },
  {
    group: 'Perception and ML',
    items: ['PyTorch', 'Open3D', 'OpenCV', 'DROID-SLAM', 'Scene graphs', 'Diffusion', 'PPO'],
  },
  {
    group: 'Embedded',
    items: ['Embedded C', 'STM32 HAL', 'ESP32', 'NVIDIA Jetson', 'PlatformIO', 'Altium PCB', 'Verilog', 'UART / I2C / SPI / BLE'],
  },
  {
    group: 'Software and infra',
    items: ['C++', 'Python', 'TypeScript', 'Java', 'Docker', 'Kubernetes', 'AWS', 'Terraform', 'GitHub Actions', 'Linux'],
  },
];
