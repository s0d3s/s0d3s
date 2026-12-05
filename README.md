<div align="center">

  <a href="https://s0d3s.github.io/"><img src="assets/hero-banner.svg" alt="SoDeS (@s0d3s) — Systems, Trading Platform &amp; DevOps Architect, Engineering Team Lead, Quantitative Data Scientist, and Open-Source Author" width="920" height="296" /></a>

  <h1 align="center">SoDeS (@s0d3s) — Systems, Trading Platform &amp; DevOps Architect</h1>

  <p>
    <a href="https://s0d3s.github.io/"><img src="assets/badges/hub.svg" alt="s0d3s.github.io Engineering Portfolio and Documentation Hub" width="178" height="28" /></a>
    <a href="https://pypi.org/user/s0d3s/"><img src="assets/badges/pypi.svg" alt="PyPI Packages by s0d3s — 140,000+ monthly downloads" width="206" height="28" /></a>
    <a href="https://crates.io/users/s0d3s"><img src="assets/badges/crates.svg" alt="Rust Crates by s0d3s on crates.io" width="159" height="28" /></a>
    <a href="mailto:s0d3s.mail@gmail.com"><img src="assets/badges/email.svg" alt="Email s0d3s.mail@gmail.com" width="226" height="28" /></a>
  </p>

</div>

**Systems, Trading Platform &amp; DevOps Architect**, **Engineering Team Lead**, and **Quantitative Data Scientist** building deterministic ultra-low-latency execution pipelines, real-time OS audio &amp; DSP engines, native **Rust / C++ / C / Python / Node.js** infrastructure, and **full-stack web platforms** — creator of **[capture-system-or-process-audio](https://github.com/s0d3s/capture-system-or-process-audio)**, **[PyAudioWPatch](https://github.com/s0d3s/PyAudioWPatch)** (*140,000+ monthly PyPI installs · 340+ dependent repositories*), **[rusty-desktop-icons](https://github.com/s0d3s/rusty-desktop-icons)**, **[Positioner](https://github.com/s0d3s/Positioner)**, and **[SQLCipherMultiplatform](https://github.com/s0d3s/SQLCipherMultiplatform)**.

<p align="center">
  <img src="assets/underline.svg" alt="" width="920" height="16" />
</p>

## `01 //` Flagship Systems &amp; Documentation Portals

<p align="center">
  <a href="https://s0d3s.github.io/capture-system-or-process-audio/"><img src="assets/card-cspa.svg" alt="capture-system-or-process-audio — Cross-platform system speaker loopback, single application/process, and microphone PCM audio capture &amp; live mixer for Python, Rust, C++17, C11, and Node.js" width="412" height="213" /></a>
  <a href="https://s0d3s.github.io/rusty-desktop-icons/"><img src="assets/card-rusty-desktop-icons.svg" alt="rusty-desktop-icons — Windows desktop icon controller and Direct3D 11 procedural HLSL GPU shader animator for Rust and Python" width="412" height="213" /></a>
</p>

### 🔊 [capture-system-or-process-audio](https://github.com/s0d3s/capture-system-or-process-audio) — Cross-Platform Audio Capture &amp; Live PCM Mixer
> **Latest Flagship Release (`v1.4.1`)** · The clean-sheet safe-Rust cross-platform successor to [`PyAudioWPatch`](https://github.com/s0d3s/PyAudioWPatch), engineered from the ground up over nearly a year for Voice AI, `Whisper` / `faster-whisper` transcription, `WebRTC`, `Electron` / `Tauri` desktop apps, and real-time DSP.

- **Capture Anything Without Virtual Audio Cables (`VB-Cable` / `BlackHole`):** Record system speaker output (`default_output`), isolate a single application or process tree (`Zoom`, `Teams`, `Spotify`, browsers, games via `find_app` / `process`), or mix `[microphone(), find_app("Zoom")]` into one drift-compensated PCM stream (`<10 ms` skew, polyphase FIR resampler, TPDF dither, live target hot-swap).
- **Native OS Substrates &amp; Zero-Allocation Hot Paths:** **Windows 10/11 (`WASAPI`)**, **Linux (`PipeWire` &amp; `PulseAudio`)**, and **Apple Silicon macOS (`Core Audio Process Taps` &amp; `ScreenCaptureKit`)** — with **0 steady-state heap allocations** on `read_into` across **Python `3.11–3.15t` (`-Xgil=0` free-threaded)**, **Safe Rust (`#![forbid(unsafe_code)]` facade)**, **C++17 RAII**, **C11 ABI**, and **Node.js / TypeScript (`N-API`)**, plus the interactive [`cspa-tui-demo`](https://s0d3s.github.io/capture-system-or-process-audio/studio-demo/) terminal studio.
- **Quick Install:** `pip install capture-system-or-process-audio` · `cargo add capture-system-or-process-audio`
- **Explore:** **[Documentation &amp; API Portal ↗](https://s0d3s.github.io/capture-system-or-process-audio/)** · **[Python SDK &amp; PyAudioWPatch Migration](https://s0d3s.github.io/capture-system-or-process-audio/sdks/python/)** · **[Rust SDK](https://s0d3s.github.io/capture-system-or-process-audio/sdks/rust/)** · **[C++17 / C11 FFI](https://s0d3s.github.io/capture-system-or-process-audio/sdks/cpp/)** · **[Node.js &amp; Adapters](https://s0d3s.github.io/capture-system-or-process-audio/adapters/overview/)** · **[PyPI](https://pypi.org/project/capture-system-or-process-audio/)** · **[crates.io](https://crates.io/crates/capture-system-or-process-audio)**

### 🖥️ [rusty-desktop-icons](https://github.com/s0d3s/rusty-desktop-icons) — Windows Desktop Icon Controller &amp; HLSL GPU Animator
> **Programmable Companion to [`Positioner`](https://github.com/s0d3s/Positioner) (`v0.2.30`)** · High-performance Windows Shell COM layout automation paired with a **Direct3D 11 procedural HLSL shader** &amp; keyframe animation engine for **Rust** and **Python**.

- **Shell Layout Control &amp; GPU Effects:** Inspect multi-monitor icon grids, persist/restore snapshots, drive sampled motion trajectories &amp; easing curves, execute custom HLSL render passes, and author choreographed sequences in the Timeline Editor demo.
- **Quick Install:** `pip install rusty-desktop-icons` · `cargo add rusty-desktop-icons`
- **Explore:** **[Documentation &amp; Sphinx API ↗](https://s0d3s.github.io/rusty-desktop-icons/)** · **[Custom HLSL Shaders](https://s0d3s.github.io/rusty-desktop-icons/concepts/shaders/custom/)** · **[Python Guides](https://s0d3s.github.io/rusty-desktop-icons/python/)** · **[Rust Guides](https://s0d3s.github.io/rusty-desktop-icons/rust/)** · **[PyPI](https://pypi.org/project/rusty-desktop-icons/)** · **[crates.io](https://crates.io/crates/rusty-desktop-icons)**

<p align="center">
  <img src="assets/underline.svg" alt="" width="920" height="16" />
</p>

## `02 //` Open-Source Ecosystem &amp; Workload Routing Matrix

| Project | Primary Workload &amp; When to Choose It | Native Substrate &amp; Distribution |
| :--- | :--- | :--- |
| **[capture-system-or-process-audio](https://github.com/s0d3s/capture-system-or-process-audio)**<br><sub><code>v1.4.1</code> · <a href="https://s0d3s.github.io/capture-system-or-process-audio/">Docs Portal</a> · <a href="https://pypi.org/project/capture-system-or-process-audio/">PyPI</a> · <a href="https://crates.io/crates/capture-system-or-process-audio">crates.io</a></sub> | Cross-platform speaker loopback, isolated single-app/process capture, `[Mic + App]` live PCM mixing, `16 kHz` Whisper/STT, `Electron`/`Node.js` &amp; `3.14t`/`3.15t` Python | `WASAPI` · `PipeWire` · `PulseAudio` · `Core Audio` · `SCK` · **Rust / Python / C++17 / C11 / Node.js** |
| **[PyAudioWPatch](https://github.com/s0d3s/PyAudioWPatch)**<br><sub>140k+/mo PyPI · 340+ Dependent Repos · <a href="https://pypi.org/project/PyAudioWPatch/">PyPI</a></sub> | Drop-in `PyAudio`-compatible Windows speaker loopback recording in Python (*use `capture-system-or-process-audio` for macOS, Linux, or per-app isolation*) | `WASAPI Shared Loopback` · `PortAudio` · **C / Python** |
| **[rusty-desktop-icons](https://github.com/s0d3s/rusty-desktop-icons)**<br><sub><code>v0.2.30</code> · <a href="https://s0d3s.github.io/rusty-desktop-icons/">Docs Portal</a> · <a href="https://pypi.org/project/rusty-desktop-icons/">PyPI</a> · <a href="https://crates.io/crates/rusty-desktop-icons">crates.io</a></sub> | Programmable Windows 10/11 desktop icon layout automation, keyframe motion timelines &amp; GPU-accelerated procedural shader effects | `Win32 Shell COM` · `Direct3D 11` · `HLSL` · **Rust / Python** |
| **[Positioner](https://github.com/s0d3s/Positioner)**<br><sub>Native Windows Desktop App</sub> | Standalone desktop GUI utility to snapshot, organize, and 1-click restore multi-monitor Windows desktop icon profiles | `Windows 10/11` · **QML / C++** |
| **[SQLCipherMultiplatform](https://github.com/s0d3s/SQLCipherMultiplatform)**<br><sub>Multiplatform Cryptography</sub> | Encrypted SQLite (`SQLCipher`) native bindings and JDBC driver integration across JVM and multiplatform targets | `SQLCipher` · `SQLite` · **Kotlin Multiplatform / JVM** |
| **[EchoNanny](https://github.com/s0d3s/EchoNanny)**<br><sub><a href="https://pypi.org/project/echonanny/">PyPI</a> (`pip install echonanny`)</sub> | Lightweight remote PC microphone streaming and voice-activity detection utility with an integrated Web UI | `Web Audio` · **Python / Web UI** |

<p align="center">
  <img src="assets/underline.svg" alt="" width="920" height="16" />
</p>

## `03 //` Principal Engineering Practice &amp; Core Stack

<p align="center">
  <a href="https://s0d3s.github.io/#profile"><img src="assets/practice-pillars.svg" alt="Principal Practice Pillars: Systems Architect &amp; Team Lead, Trading Platform Architect, Quantitative Data Scientist, and DevOps &amp; Platform Architect" width="920" height="178" /></a>
</p>

- **Systems Architecture &amp; Engineering Leadership:** End-to-end 0-to-1 technical ownership across distributed backends, event-driven services, and native engines, strict cross-language FFI/ABI contracts, and engineering team leadership through production scale.
- **Trading Platforms &amp; Deterministic Low-Latency Systems:** High-throughput order execution pipelines, real-time market-data feed handlers, lock-free SPSC concurrency, zero-allocation hot paths, and bounded tail-latency engineering.
- **Quantitative Data Science, ML &amp; Signal Processing:** Time-series &amp; alpha/statistical modeling, execution analytics, real-time ML/DSP pipelines, and zero-copy Python, `NumPy`, and `SQL` compute layers over Rust and C++.
- **DevOps, Platform SRE &amp; Full-Stack Delivery:** Containerized `Linux` &amp; `Docker` infrastructure, multi-OS CI/CD &amp; OIDC release governance, production observability/SRE, real-time `WebSocket`/`REST` APIs, and modern `TypeScript`/`Node.js` full-stack web applications.

<div align="center">

  <p>
    <img src="assets/badges/stack-systems.svg" alt="Systems Languages: Rust, C++, and C" width="185" height="26" />
    <img src="assets/badges/stack-python.svg" alt="Data, Backend &amp; AI Languages: Python, SQL, and R" width="210" height="26" />
    <img src="assets/badges/stack-web.svg" alt="Full-Stack Web: TypeScript, Node.js, and Modern Web UI" width="243" height="26" />
    <img src="assets/badges/stack-jvm.svg" alt="JVM &amp; Multiplatform: Kotlin and Java" width="153" height="26" />
  </p>
  <p>
    <img src="assets/badges/stack-trading.svg" alt="Trading Platforms: Real-Time Order Execution and Market-Data Pipelines" width="243" height="26" />
    <img src="assets/badges/stack-arch.svg" alt="Systems Architecture: Distributed Backends, Lock-Free Concurrency, and Cross-Language FFI/ABI" width="313" height="26" />
    <img src="assets/badges/stack-quant.svg" alt="Quantitative Data Science &amp; ML: Time-Series, Statistical Modeling, NumPy, and Real-Time DSP" width="268" height="26" />
  </p>
  <p>
    <img src="assets/badges/stack-devops.svg" alt="DevOps &amp; Platform SRE: Linux, Docker Containers, CI/CD, OIDC, and Observability" width="268" height="26" />
    <img src="assets/badges/stack-backend.svg" alt="Real-Time Backend &amp; Streaming I/O: WebSockets, REST APIs, and High-Concurrency Async" width="294" height="26" />
    <img src="assets/badges/stack-native.svg" alt="Cross-Platform OS &amp; GPU Engineering: Win32, POSIX, macOS Internals, and GPU Shaders" width="255" height="26" />
  </p>

</div>

<p align="center">
  <img src="assets/underline.svg" alt="" width="920" height="16" />
</p>

<div align="center">
  <p>
    <b>Direct Channels</b> — Available for architectural consulting, engineering leadership, <b>trading &amp; real-time platform</b> initiatives, and open-source collaboration.<br/>
    <a href="https://s0d3s.github.io/"><b>s0d3s.github.io</b></a> ·
    <a href="mailto:s0d3s.mail@gmail.com"><b>s0d3s.mail@gmail.com</b></a> ·
    <a href="https://pypi.org/user/s0d3s/"><b>PyPI (@s0d3s)</b></a> ·
    <a href="https://crates.io/users/s0d3s"><b>crates.io (@s0d3s)</b></a>
  </p>
</div>
