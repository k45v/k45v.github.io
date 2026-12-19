---
layout: cv
permalink: /cv/
title: cv
cv_pdf: cv.pdf
description: Last updated November 2026
---

## Summary

Systems technical leader with 14+ years of experience across silicon, OS, and firmware for physical devices at scale: Apple's 1B+ devices (iPhone, Apple Watch, HomePod, Mac), Google Pixel silicon, and a UAV autopilot. I enjoy bringing research and 0-to-1 platforms to production; I set multi-year technical direction, align research, hardware, and software teams from concept to launch, and stay hands-on in code, performance data, and AI-assisted workflows. My background spans constrained-hardware systems, embedded sensing and control, HW/SW co-design, and secure on-device platforms.

## Core Expertise

| Area | Details |
| :--- | :--- |
| **System software** | OS kernels (XNU, L4, Linux), embedded OS, firmware, device drivers, IPC and shared memory, boot/shutdown and OTA/restore flows |
| **Sensing & control** | INS sensor front end (MEMS IMU, magnetometer, pressure, altimeter), calibration, filtering; low-power on-device motion-state classification; PID/fuzzy and closed-loop cooling/actuation control, DO-178C-compliant code gen, MIL/SIL/HIL; 18-sensor DAQ |
| **Compute & perf.** | Custom silicon (secure storage IC); heterogeneous SoCs (AP, co-processors, accelerators); ARM (Apple A9–A10/S2, Snapdragon, Cortex-A8/NEON, Cortex-A32), PowerPC MPC555; constrained-edge power/latency/memory budgeting, profiling (perf, PMU), CUDA, OpenMP, LLVM |
| **AI-assisted eng.** | LLM/agentic workflows for microarchitecture-spec and kernel code review and multi-year codebase analysis; rapid prototyping; cross-org technical roadmaps |
| **Security & identity** | Hardware roots of trust, secure enclaves, multi-user anti-replay storage, key provisioning, hardware-enforced isolation, cross-core SoC threat modeling |
| **Languages & buses** | C, C++, Python, ARM assembly, MATLAB/Simulink/Stateflow; CAN, SPI, I²C, UART |

## Experience

### Google — Mountain View, CA
**Software Engineering Manager** · *Jul 2022–Present*

Lead a 0-to-1 embedded platform software effort and team at the HW/SW boundary of Pixel SoCs.

- **Set multi-year technical direction:** authored the three-year roadmap for a 0-to-1 security-focused technology effort; aligned firmware, verification, and simulator teams in Mountain View and Bangalore and defined the process to open-source a subset of the work.
- **Built 0-to-1 platform and blocking CI:** led the platform from concept to a working prototype on emulator and simulator environments (hardware-enforced isolation, IPC APIs, app/driver workflows, onboarding docs), mentored a PhD intern, and enabled blocking emulator-based presubmit/postsubmit CI.
- **Owned performance characterization and cross-org alignment:** benchmarked latency and memory footprint (CoreMark, RTOS microbenchmarks, and production workloads) against peer embedded RTOSes, rewriting kernel/userspace code for review data; ran three technical workshops and pitched to Google Research, Silicon, and Pixel.
- **People leadership:** manage a team through OKRs, design/code reviews, AI-workflow coaching, check-ins, compensation, and hiring, with 100% favorable (top-rated) manager-survey results.

### Facebook Reality Labs (Meta) — Burlingame, CA
**Staff Software Engineer** · *Jan 2021–Jul 2022*

- Helped set technical direction of the Android Service Foundations (AR/VR) team on memory footprint, security, and developer experience; authored a proposal to architect and deploy a new OS.

### Apple — Cupertino, CA
**Senior Software Engineer, Core OS** · *Feb 2014–Jan 2021*

XNU/L4 kernels, drivers, power, memory, storage, and security across 1B+ devices (iPhone, Apple Watch, HomePod, Mac).

- **Architected and led a fault-tolerant, multi-user, multi-OS [hardware-backed anti-replay storage stack](https://support.apple.com/guide/security/volume-encryption-with-filevault-sec4c6dc1b6e/1/web/1)** spanning the [Secure Enclave](https://support.apple.com/guide/security/the-secure-enclave-sec59b0b31ff/1/web/1) and application processor (7+ engineers across 5+ teams), enforcing multi-user privacy and personal and biometric data isolation across shared and personal devices (including Apple Pay and full macOS volumes).
- **Championed a new secure storage IC:** co-defined its architecture, interface, and security with Silicon Engineering; led a team of three to ship drivers, replay-safe wear leveling, and factory test support.
- **Prototyped Week-of-Code ideas** later productized as **[iCloud Private Relay](https://support.apple.com/en-us/102602)** and **[iMessage threaded replies](https://support.apple.com/en-us/104974)**; contributed to the public iOS Security Guide.
- Reworked iOS boot, shutdown, and restore (tethered and OTA) flows to migrate the installed base to the new storage stack, and integrated cryptographic effacement into [“Erase All Content and Settings.”](https://support.apple.com/guide/personal-safety/restore-device-to-factory-settings-ips4603248a8/web)
- Implemented **device identity-key provisioning** (FIPS-certified TRNG) for A9, A9X, A10, and S2 (Apple Watch) SoCs; contributed to TRNG, PKA, AES, and SHA2 drivers; applied the learnings to a provisioning framework enabling Apple Authorized Service Providers to perform secure screen replacements worldwide, cutting repair wait times.

### American University of Sharjah — Sharjah, UAE
**Research Engineer, UAV Autopilot** · *Nov 2010–Jul 2012*

- **Sole embedded engineer** taking a fixed-wing UAV autopilot toward production: designed flight-computer (MPC555), power, INS, and ground-station hardware and firmware for a 90 g, 4 W stack benchmarked against Kestrel.
- **Built the INS sensing chain:** 3-axis MEMS gyros and accelerometers, magnetometer, pressure sensors for altitude and airspeed, and an altimeter, with per-sensor calibration, temperature compensation, and signal conditioning, feeding a GPS/INS Kalman filter; calibrated airspeed against a commercial autopilot in lieu of a wind tunnel.
- **Autopilot control & validation:** with control engineers, developed Simulink/Stateflow autopilot models (waypoint navigation; PID and fuzzy gain-scheduled attitude, heading, altitude, and airspeed hold; manual override; link/GPS-loss and low-battery failsafes); generated DO-178C-compliant flight code and validated it via MIL/SIL/HIL (dSPACE).
- Wrote a packet-based telemetry protocol synchronized within milliseconds for a sub-0.2 s pilot-response target.

## Earlier Experience & Selected Projects

### Qualcomm — San Diego, CA
**Software Engineering Intern** · *May 2013–Aug 2013*

- Designed an on-device motion-state estimator (C++, POSIX threads) that combines a sensitive and an accurate motion detector into no/weak/strong motion states, used to gate Wi-Fi scans for indoor positioning (GTP-WiFi), reducing power and location jitter.

### North Carolina State University — Raleigh, NC
**Graduate Projects & Research Assistant** · *Sep 2012–Dec 2013*

- **Edge performance & GPUs:** 15× N-body speedup on ARM Cortex-A8 via profiling, NEON SIMD assembly, and prefetching (PMU kernel module); CUDA 2D convolution optimized with shared memory; LLVM optimization passes; 3rd place at [XCDC 2013](https://k45v.github.io/blog/2013/xcdc/) (kernel clock/PLL tuning on Snapdragon APQ8060 from 1.2 to 1.5 GHz).
- **Research Assistant (DANCE group):** worked on reproducing failed executions from console log traces for Hadoop.

### Orion Racing India (Formula Student) — Mumbai, India
**Electronics Team Captain** · *May 2009–Sep 2010*

- Led six engineers building the car's [Data Acquisition Unit (DAQ)](https://k45v.github.io/blog/2010/daq/) (18 calibrated sensors logged at 36 Hz, 4th-order Sallen-Key anti-aliasing and moving-average filtering, GPS over UART, RTC over I²C, SD logging over SPI, automated cooling control), CAN-linked color LCD steering display, [power supply](https://k45v.github.io/blog/2010/switching-supplies/), [wiring harness](https://k45v.github.io/blog/2010/wiring-diagrams/), and electric gear shift.
- Top 8 of 78 international teams for “Most Innovative Use of Electronics” at [Formula Student Germany](https://www.formulastudent.de/fsg/) 2010; built and tested an 18 kW electric race car prototype in a month.

## Education

### North Carolina State University — Raleigh, NC
**M.S., Computer Engineering** (GPA 4.22/4.0) · *Aug 2012–Dec 2013*

Coursework: parallel architectures, OS, embedded Linux, GPGPU/vector architectures (CUDA), compilers (LLVM), device drivers.

### University of Mumbai — Mumbai, India
**B.E., Electronics Engineering** (First Class) · *Jul 2006–May 2010*

Electives: image processing, embedded systems, real-time processing.

## Patent & Publications

- **US Patent 10,320,563:** Kumar Saurav et al., [“Cryptographic entropy tree”](https://patents.google.com/patent/US10320563B2/en) (Apple; filed September 2016).
- [“Extending Cache Replacement Policies of GPGPU-Sim”](https://k45v.github.io/assets/pdf/gpgpusim.pdf) (SRRIP, BRRIP, LFU), April 2013.
- [“An Overview of Scheduling Policies Targeted at Improving Performance/Efficiency in Multi-cores,”](https://k45v.github.io/assets/pdf/scheduling.pdf) March 2013.

## Selected Awards

- **2nd place, Hack the Q:** Qualcomm hackathon, San Diego (2013).
- **3rd place, [XCDC](https://k45v.github.io/blog/2013/xcdc/) (eXtreme Computer Design Competition):** kernel clock/PLL tuning on Snapdragon APQ8060 from 1.2 to 1.5 GHz (2013).
- **Top 8 of 78 international teams, [Formula Student Germany](https://www.formulastudent.de/fsg/):** “Most Innovative Use of Electronics” (2010).
- **1st place, Open Hardware project display:** IEEE, Shah and Anchor College of Engineering (2010).
- **Narotam Sekhsaria Foundation Scholarship:** academic excellence (2009).
- **2nd place, Autonomous Robotics:** IEEE, Shah and Anchor College of Engineering (2008).
- **Full tuition waiver:** 11th and 12th grade academic excellence.
