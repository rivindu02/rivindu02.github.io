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
      'Earlier: the Isaac Sim Go2 testbed, A* waypoint planning and a ROS 2 waypoint follower.',
    ],
  },
  {
    org: 'Yaala Labs',
    role: 'Software engineering intern',
    period: 'Nov 2025 - May 2026',
    points: [
      'Backend services in TypeScript and Java on a live production fintech platform, in a reviewed PR workflow with end-to-end tests.',
      'Containerised and deployed services with Docker, Podman and Kubernetes on AWS (EC2, ECS Fargate, Lambda).',
      'Moved authentication from Auth0 to self-hosted Keycloak, from realm migration to the API Gateway authorizer and frontend OIDC flow.',
    ],
  },
];

export const skills = [
  {
    group: 'Robotics',
    items: ['ROS 2 Humble', 'Isaac Sim', 'MuJoCo', 'Gazebo', 'EKF / SLAM', 'KISS-ICP', 'A* planning'],
  },
  {
    group: 'Perception and ML',
    items: ['PyTorch', 'Open3D', 'OpenCV', 'DROID-SLAM', 'Scene graphs', 'Diffusion', 'PPO'],
  },
  {
    group: 'Embedded',
    items: ['STM32 / C', 'ESP32', 'PlatformIO', 'Altium PCB', 'Verilog', 'Sensor drivers'],
  },
  {
    group: 'Software and infra',
    items: ['Python', 'C++', 'TypeScript', 'Docker', 'Kubernetes', 'Terraform', 'AWS', 'Linux'],
  },
];

export const awards = [
  { title: '4th place, Sri Lanka Robot Challenge 2025', detail: 'University category, team PixieBots' },
  { title: 'Finalist, Robofest 2025', detail: 'Micromouse, 16 x 16 maze' },
  { title: '4th place, Brainstorm 2025', detail: 'PathoAssist, microscope video processing' },
  { title: 'Finalist, SPARK Challenge 2025', detail: 'Echo-Guard noise monitoring' },
];
