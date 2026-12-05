---
title: Robot Design and Competition 2024
result: An ATmega2560 robot that attempted eight autonomous tasks in ten minutes, from decoding a line-width barcode to stacking boxes by height with a 2-DoF arm.
summary: Built for the department's Robot Design and Competition 2024. Line, colour and dotted-line following, maze navigation, timed portal crossing, box handling and a coin drop over rough terrain.
category: robotics
period: 2024
role: Team coursework, EN2533 Robot Design and Competition
team: Team project
stack: [C++, ATmega2560, PID control, IR array, Colour sensors, Servos]
repo: https://github.com/rivindu02/EN2533-Robotic-Design-and-Competition-
links:
  - label: Competition video
    href: https://youtu.be/30hX-Og9dUU
cover: ../../assets/p/en2533-robot.jpg
coverAlt: The blue competition robot on the arena grid between red and blue checkpoint squares.
coursework: true
order: 33
---

- **Barcode:** IR sensors tell 3 cm and 6 cm lines apart while encoder PID keeps the robot straight; a state machine turns the widths into a binary number.
- **Navigation:** maze solving, red or blue path following, dotted-line following and timing a gate that opens every 5 seconds.
- **Manipulation:** a custom 2-DoF arm grips, lifts and places boxes of 5, 10 and 15 cm by height.
- **Finish:** crossing uneven terrain and dropping a coin on a magnetic spot.
