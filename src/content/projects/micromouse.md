---
title: Micromouse robot
result: An STM32 maze solver that explores with flood fill, proves the shortest path on the way back and speed-runs it. Robofest 2025 finalist.
summary: Firmware, PCB and mechanics for a 16 x 16 classic micromouse, plus a host simulator that runs the same maze logic to test it off the robot.
category: embedded
period: 2025
role: Team project
team: Robofest 2025 team
stack: [Embedded C, STM32 HAL, STM32F411, Altium, Flood fill, Python]
metrics:
  - value: 72 to 26
    label: cells, first route versus proven shortest route
  - value: 84 MHz
    label: STM32F411 Cortex-M4
repo: https://github.com/rivindu02/Micromouse-Robot
video:
  name: mm-finals
  alt: The micromouse running the maze at the Robofest 2025 finals, shown at three times speed.
featured: true
order: 4
---

## The problem

A micromouse has to find the centre of an unknown 16 x 16 maze, then run the shortest route as fast as possible. Finding a route is easy. Knowing it is the shortest one needs a strategy for which unseen cells are worth checking.

## Approach

- **Explore:** follow the flood fill to the centre, sensing walls with four IR emitter and receiver pairs.
- **Return:** if the route found is longer than the best route that might exist through unseen cells, check those cells on the way back.
- **Speed run:** run the shortest path over everything seen.
- Motion control with quadrature encoders on two timers and gyro-only heading from the IMU.
- Wall readings subtract ambient light: each IR channel is sampled with its emitter off, then on, with microsecond delays from the Cortex-M4 DWT cycle counter.
- PID loops take their time step from the 1 ms HAL tick, and encoder counts come from hardware timers in quadrature mode, so no counts are lost to interrupts.
- A host simulator compiles the same C maze logic against stubbed hardware calls (`tools/sim/sim_main.c`) and renders full runs on test mazes, so exploration bugs are found off the robot.

<video data-loop muted loop playsinline preload="none" poster="/media/mm-exploration-poster.jpg" aria-label="Simulated run: explore to the centre, check other routes on the way back, then speed run">
  <source src="/media/mm-exploration.mp4" type="video/mp4" />
</video>

*Simulated run on a complex maze. The first route to the centre is 72 cells; after checking unseen cells on the way back, the speed run takes 26.*

## Hardware

| Block | Part |
| --- | --- |
| MCU | STM32F411CEU6 at 84 MHz |
| Motor driver | DRV8833, 20 kHz PWM |
| Wall sensing | 4 x SFH4545 emitters, 4 x TEFT4300 receivers |
| Heading | MPU9250-family IMU over SPI |
| Board | Custom PCB in Altium, STEP mechanics |
| Telemetry | Bluetooth serial at 9600 baud for calibration and tuning logs |

![The team at the Robofest 2025 finals](../../assets/p/mm-team.jpg)
