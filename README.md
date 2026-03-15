# 🦄 Unicorn Synth

A magical, child-friendly web synthesizer built with Vue 3 and Tone.js. Designed for a fun and colorful musical experience!

![Unicorn Synth Screenshot](./screenshot.png)

## ✨ Features

- **Magical Piano**: A full 61-key (5 octaves) virtual keyboard with Russian solfege labels (До, Ре, Ми...).
- **Magic Drums**: A 4x4 drum pad grid with classic drum sounds (Kick, Snare, Toms, Hi-hats) and visual feedback.
- **Instrument Selection**: Choose between Magic Piano, Fairy Flute, Starlight Synth, and Music Box.
- **MIDI Support**: Plug-and-play support for external MIDI controllers.
  - **Pads**: MIDI notes 48-63 (Channel 10) trigger the on-screen drum pads with visual highlights.
  - **Keys**: Standard MIDI piano notes are mapped 1:1.
- **Cute Design**: A pink, bubbly, and interactive interface with animations and emojis.
- **Volume Control**: Easy-to-use master volume knob.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:gerasem/unicorn-synth.git
   cd unicorn-synth
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173` and click "Play Music 🎶"!

## 🛠️ Built With

- **Vue 3** - Frontend framework.
- **Tone.js** - Advanced Web Audio framework for synthesis.
- **WebMidi.js** - MIDI device handling.
- **Vite** - Build tool.

## 📜 License

MIT
