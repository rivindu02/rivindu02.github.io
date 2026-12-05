---
title: Echo-Guard noise monitoring
result: ESP32 noise sensors publish over MQTT to a Raspberry Pi, which bridges them to a React map that shows levels live and alerts on loud spots. SPARK Challenge 2025 finalist.
summary: A distributed noise-monitoring system with field sensors, a Pi broker and WebSocket bridge, and a live web map, plus a simulator for testing without hardware.
category: embedded
period: 2025
role: Team project, SPARK Challenge 2025
team: SPARK Challenge 2025 team
stack: [ESP32, Arduino, MQTT, Mosquitto, Python, WebSockets, React]
repo: https://github.com/rivindu02/Echo-Guard
cover: ../../assets/p/echo-guard.jpg
coverAlt: An Echo-Guard sensor node, a small enclosure with a foam-covered microphone, mounted on a pole outdoors.
order: 30
---

- **Sensors:** ESP32 nodes measure noise level and publish to MQTT.
- **Server:** a Raspberry Pi runs the Mosquitto broker and a Python WebSocket server that forwards readings to the browser.
- **Web map:** a React interface places each sensor on an interactive map, updates in real time, alerts on high levels and shows connection status.
- **Testing:** a fake ESP32 publisher and an MQTT connection check let the pipeline run without sensors.
