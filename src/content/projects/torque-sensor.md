---
title: Wireless strain-gauge torque sensor
result: Rides on the shaft it measures, with a 24-bit bridge ADC, BLE 5.1 telemetry and inductive power instead of wires.
summary: Full-bridge strain gauges on a shaft, an INA333 front end with DAC offset trim, an HX711 ADC and a DA14531 BLE module, powered through a Qi-style coil pair and read on a live dashboard.
category: embedded
period: 2025
role: DA14531 firmware, mainly C with some assembly-level code, for the BLE link from the flex-PCB sensor to the end device; soldering on the flex PCB. Team coursework, EN2160 Electronic Design Realization
team: Team of eight
stack: [C, DA14531, Keil, Altium, HX711, BLE 5.1, Python]
metrics:
  - value: 24-bit
    label: HX711 bridge ADC, 10 or 80 Hz
  - value: 160x
    label: INA333 instrumentation amplifier gain
repo: https://github.com/Pixie-bots/Torque-Sensor
cover: ../../assets/p/torque-inside.jpg
coverAlt: Inside the torque sensor housing. The shaft runs between two bearings and couplers, with the receiver coil, the signal board wrapped around the shaft, and a second board on the housing wall.
coursework: true
order: 16
---

## The problem

A torque sensor on a rotating shaft cannot use wires for power or data. Slip rings add cost, noise and wear.

## Approach

- **Sensing:** two dual-grid foil gauges at ±45° form a full Wheatstone bridge, for shear sensitivity and temperature compensation.
- **Conditioning:** an INA333 amplifies the bridge output 160 times; an MCP4728 DAC sets the offset so the signal uses the ADC's full range.
- **Conversion:** an HX711 24-bit ADC, built for bridge sensors, samples at 10 or 80 Hz.
- **Telemetry:** a DA14531MOD reads the ADC and sends torque over BLE 5.1 to a phone or PC.
- **Power:** a USB-driven inverter and transmit coil couple to a receive coil on the shaft; a Schottky rectifier and regulator give 5 V to the electronics.
- **Dashboard:** a host app plots torque live, stores readings in SQLite, and exports CSV and PDF.

The repository holds the schematics and PCBs for the transmitter and the receiver, the mechanical design, the DA14531 firmware, and the design report.
