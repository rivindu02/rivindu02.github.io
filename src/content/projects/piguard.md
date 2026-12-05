---
title: PiGuard security camera
result: A Raspberry Pi camera that records three minutes of video when its PIR sensor fires, sounds a buzzer and sends the clip to Telegram.
summary: Motion-triggered recording with night-vision camera support, live streaming and remote control from a web dashboard.
category: embedded
period: 2025
role: Solo project
stack: [Python, Raspberry Pi, Flask, Socket.IO, OpenCV, picamera2, Telegram Bot API]
repo: https://github.com/rivindu02/Smart-Security-camera
order: 34
---

- **Trigger:** an HC-SR501 PIR sensor on GPIO 17 starts recording and a buzzer on GPIO 18.
- **Camera:** a Pi Camera with infrared night vision, or any USB camera.
- **Alerts:** each clip goes to a Telegram chat through a bot.
- **Dashboard:** a Flask and Socket.IO page streams live video and lets you toggle detection, sound the alarm or take a snapshot.
