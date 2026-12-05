---
title: Smart Parking Assistant
result: A Flask parking dashboard that shows each spot's status on a live map, links spots to number plates and lets users claim or free a spot. SLIoT Challenge 2025 entry.
summary: Team Sentinels' prototype with a spot map, admin login and plate-based users over SQLite, with a custom sensor PCB designed for occupancy sensing.
category: embedded
period: 2025
role: Team Sentinels, SLIoT Challenge 2025
team: Team Sentinels
stack: [Python, Flask, SQLite, JavaScript, PCB design]
repo: https://github.com/rivindu02/Smart-Parking-Assistant
cover: ../../assets/p/parking-pcb.jpg
coverAlt: 3D render of the custom sensor PCB with an ESP8266 Wi-Fi module.
order: 38
---

- **Dashboard:** a grid and a map of parking spots, each marked free, occupied or reserved, refreshed from the server.
- **Users:** the latest plate read becomes the current user; spots record the plate that holds them.
- **Admin:** a login for staff, with editable spots.
- **Hardware:** a custom PCB for occupancy sensors. The proposal also covers plate recognition, reservations and demand prediction, which are not in this prototype.
