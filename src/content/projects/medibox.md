---
title: Medibox medicine reminder
result: An ESP32 medicine reminder with NTP-synced alarms, storage temperature and humidity alerts, and a Node-RED dashboard over MQTT for remote control.
summary: Two modes on one board. A local mode with an OLED menu and alarms, and an IoT mode that streams sensor data to Node-RED and drives a light-controlled servo shade.
category: embedded
period: 2025
role: Solo coursework, EN2853
stack: [ESP32, C++, PlatformIO, MQTT, Node-RED, Wokwi]
repo: https://github.com/rivindu02/EN2853-Medibox
cover: ../../assets/p/medibox-wokwi.png
coverAlt: Medibox wired in the Wokwi ESP32 simulator, with an OLED display, DHT22 sensor, buzzer, LED and four buttons.
coursework: true
order: 31
---

- **Alarms:** time from an NTP server with a configurable time zone, several medicine alarms, snooze and stop.
- **Storage conditions:** a DHT22 tracks temperature and humidity and warns when they leave the safe range.
- **Interface:** a 128 x 64 OLED with four buttons, a buzzer and an LED, all non-blocking with debounced inputs.
- **IoT mode:** readings go to a Node-RED dashboard over MQTT as JSON. An LDR drives a servo shade, with sampling intervals set remotely from 1 to 60 seconds.
- Tested in the Wokwi ESP32 simulator before hardware.
