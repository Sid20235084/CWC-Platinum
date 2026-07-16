# Quantum Apocalypse: The Last Timeline

**A Post-Quantum Cryptography (PQC) Awareness Strategy Game**
Built for the Cisco CWC-Platinum Flag Challenge.

---

## 📖 The Mission
The year is 2026. The Keystone Global Research Network (KGRN) relies entirely on 2015-era classical cryptography. Adversaries from 2065—known as *The Clockbreakers*—have arrived with Titan-Class Quantum Engines. Their strategy: **Harvest-Now-Decrypt-Later (HNDL)**. They are actively siphoning our encrypted transit traffic today so they can break it in the future and alter the timeline.

As the Lead Security Architect for Project TimeLock-Q, you have a $55M emergency budget. Your mission is to migrate the KGRN infrastructure to NIST-standardized Post-Quantum Cryptography before The Clockbreakers harvest enough data to rewrite history.

## 🎮 Play the Game
**[Play the Live Demo Here](https://Sid20235084.github.io/CWC-Platinum/)**

## ✨ Features
This project translates highly complex cybersecurity architecture into an interactive, cause-and-effect simulation tool designed for executive and technical education.

- **Dynamic Network Canvas:** Watch the KGRN architecture upgrade in real-time. Nodes transition from vulnerable (Red) to secured (Cyan/Green) as you deploy quantum defenses.
- **Resource Management:** Balance your $55M Budget against Network Uptime and Timeline Integrity. Poor architectural decisions will immediately crash the network or result in timeline fractures.
- **Interactive Educational Glossary:** A built-in "Buzzword Breakdown" allows players to reference complex concepts (like Shor's Algorithm, FIPS 203 ML-KEM, and Dual-Stack Certificate Authorities) at any time.
- **Phased PQC Migration:** Play through 4 distinct acts mapped directly to a real-world enterprise migration strategy (Crawl, Walk, Run).

## 🧩 Mapping to the Gold Flag Blueprint
This game was built as a direct, 100% accurate continuation of our team's Gold Flag Network Design answers. 
- **The Architecture:** Accurately renders HQ (The Keystone Citadel) alongside Aurora, Meridian, Helix Island, Horizon, Stormline Mobile Command, and AWS/Azure Cloud.
- **The Hardware:** Decisions involve upgrading specific legacy Cisco hardware, including ASA Firewalls with FirePOWER, ISR/ASR WAN routers, Catalyst/Nexus switches, and Cisco ISE.
- **The Defense:** The game forces the player to deploy the exact cryptographic standards outlined in our Phase 1 submission (Hybrid IKEv2, Hybrid TLS 1.3, MACsec, and ML-DSA FIPS 204 signatures).

## 🛠️ Technologies Used
This application was built with a focus on maximum accessibility, zero dependencies, and instant load times (< 50KB total size).
- **Vanilla HTML5:** Semantic structure and game UI.
- **Vanilla CSS3:** Custom CSS variables for a cohesive cyberpunk aesthetic, flexbox/grid layouts, and micro-animations.
- **Vanilla ES6 JavaScript:** Custom class-based state management (`game.js`) and dynamic HTML5 Canvas rendering (`network.js`).
- **Data-Driven Architecture:** All dialogue, acts, and decisions are decoupled into `data.js` for infinite scalability without touching the core rendering engine.

## 🚀 How to Run Locally
Because this project uses zero external dependencies, running it is incredibly simple:
1. Clone this repository: `git clone https://github.com/Sid20235084/CWC-Platinum.git`
2. Open the `index.html` file in any modern web browser (Chrome, Firefox, Edge, Safari).
3. No build steps, no Node modules, no local server required!

---
*Created by Team Zero Latency for the Cisco Platinum Flag Challenge.*
