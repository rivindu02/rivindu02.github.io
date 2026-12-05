---
title: Torque sensor BLE dashboard
result: A host app that finds the torque sensor over BLE, converts its ADC readings to torque, logs them to SQLite and plots them live, with CSV and PDF export.
summary: The receiving side of the wireless torque sensor. A Python BLE client and a Flask web dashboard with a live plot, threshold alert and data export.
category: embedded
period: 2025
role: Team coursework, EN2160 Electronic Design Realization
team: Team of eight
stack: [Python, Bleak, Flask, SQLite, JavaScript, ReportLab]
repo: https://github.com/rivindu02/Torque-sensor-Dashboard
cover: ../../assets/p/torque-dashboard.jpg
coverAlt: The torque sensor dashboard plotting a live torque reading received over BLE, with threshold and export controls.
coursework: true
partOf: torque-sensor
order: 17
---

- **BLE client:** scans for the transmitter by its service UUID with Bleak, connects and subscribes to notifications.
- **Conversion:** each packet is parsed as an ADC count, converted to bridge voltage and then to torque.
- **Storage:** readings are logged to SQLite with timestamps.
- **Dashboard:** a Flask page shows connection status, the latest torque and a live plot, with an adjustable alert threshold.
- **Export:** CSV and PDF reports of the logged data.
