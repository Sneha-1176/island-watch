<div align="center">

# ⚔️ ISLAND WATCH

### *A 2D Top-Down Medieval Action Survival Game*

[![Platform](https://img.shields.io/badge/Platform-PC%20%26%20Android-6E7055?style=for-the-badge)](https://github.com/Sneha-1176/island-watch)
[![Engine](https://img.shields.io/badge/Phaser-4.3-B5945B?style=for-the-badge&logo=phaser&logoColor=white)](https://phaser.io/)
[![Frontend](https://img.shields.io/badge/React-19%20%2B%20TypeScript-1F1D1A?style=for-the-badge&logo=react&logoColor=E6B852)](https://react.dev/)
[![Styling](https://img.shields.io/badge/Tailwind%20CSS-v4-47ABA9?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Modes](https://img.shields.io/badge/Modes-Story%20%7C%20Endless-8F292B?style=for-the-badge)](#game-modes--wave-structure)

**Defend the Black Castle and survive relentless waves of Goblins, Archers, Lancers, and Captain Vorn on a pixel-art medieval island.**

*Diploma in ICT · Game Development Project*  
**Guide:** K. F. Chaudhari  
**Team:** Tanvi Dholakiya · Sneha Jain · Raisha Senjaliya

</div>

---

## 🎨 Visual & Color Identity

Inspired by classic medieval parchment manuscripts and pixel-art tactical arenas, **Island Watch** pairs warm, high-contrast HUD panels with rich island terrain:

| Palette Role | Hex | Usage |
| :--- | :--- | :--- |
| **Warm Parchment** | `#F5EFE0` / `#F4EFE6` | Typography, parchment panels, title typography |
| **Bronze & Banner Gold** | `#B5945B` / `#E6B852` | Primary CTAs, borders, shield accents, upgrade highlights |
| **Olive Garrison** | `#6E7055` | Architecture badges, mode tags, tactical cards |
| **Crimson Valor** | `#8F292B` | Red Warrior crest, health/danger indicators, boss alerts |
| **Island Sea Teal** | `#47ABA9` | Surrounding ocean shoreline & pixel water backdrop |
| **Obsidian Slate** | `#0B1B2B` / `#1F1D1A` | HUD backdrop, modal overlays, crisp dark ink |

---

## 🏰 Project Premise & Playable Scope

> **Island Watch** is a survival fight for one island — a 2D top-down medieval action survival game where the **Red Warrior** defends an isolated stronghold against escalating enemy waves.

- **Interactive Survival Gameplay:** Responsive 4-directional movement, directional sword slashes, and evasive dashes with cooldown management and post-hit invulnerability frames.
- **Distinct Enemy AI:** Three enemy archetypes governed by an explicit AI state machine, culminating in a multi-phase boss battle.
- **Tactical Island Arena:** Surrounded by ocean water and rocky shorelines, featuring the central **Black Castle**, an automated **Archery Tower**, trees, rocks, and bushes that shape positioning and kiting paths.
- **Cross-Device Controls:** Full keyboard controls for **PC** and an automatic virtual joystick + action buttons HUD for **Android / touch devices**.
- **Two Game Modes:** Play through the 5-wave **Story Mode** finale or test your endurance in **Endless Mode**.

---

## 🎮 Controls

### 🖥️ PC (Keyboard)
| Action | Key |
| :--- | :--- |
| **Move** | `W` `A` `S` `D` or `Arrow Keys` |
| **Sword Attack** | `Space` |
| **Dash / Escape** | `Shift` |
| **Pause** | `Esc` |

### 📱 Android / Touch Devices
Automatically activates on touchscreens (`MobileControls`):
- **Left Thumb:** Virtual movement joystick
- **Right Thumb:** **Attack** button & **Dash** button

---

## 👾 Enemy Roster & AI Behaviour

Enemies follow a structured 5-state AI flow:

```text
IDLE ──▶ CHASE ──▶ ATTACK PREPARATION ──▶ ATTACK ──▶ RECOVERY
```

| Enemy | Archetype | Behaviour |
| :--- | :--- | :--- |
| **Goblin** | Melee Rusher | Chases the Red Warrior and strikes at close range. |
| **Archer** | Ranged Skirmisher | Maintains tactical distance and fires arrows across the island. |
| **Lancer** | Heavy Charger | Locks onto targets and executes high-speed charge attacks requiring timed dodges. |
| **Captain Vorn, Black Knight** | **Final Boss (Wave 5)** | Multi-phase encounter featuring a dedicated boss health bar, slam & charge attacks, and heightened aggression in Phase 2. |

---

## 🌊 Game Modes & Wave Structure

### Story Mode (5 Waves)
| Wave | Title | Threat Composition |
| :--- | :--- | :--- |
| **Wave 1** | *The Shore Scouts* | Goblins |
| **Wave 2** | *Rain of Arrows* | Goblins & Archers |
| **Wave 3** | *Iron Lancers* | Goblins, Archers & Lancers |
| **Wave 4** | *The Red Tide* | Increased swarms of all three enemy types |
| **Wave 5** | *The Black Warrior* | **Final Boss — Captain Vorn, Black Knight** |

### Survival Loop & Upgrades
After clearing each wave, choose **1 of 3 tactical upgrades** to strengthen your defense:
- **Sword Damage** · **Attack Speed** · **Sword Range**
- **Dash Cooldown** · **Max Health**
- **Garrison Archery Tower** *(unlocks/upgrades automatic arrow-firing tower support)* · **Master Bowyers**

```text
Title Screen ──▶ Start Game ──▶ Survive Wave ──▶ Clear Wave
                                                     │
Victory / Game Over ◀── Final Boss ◀── Next Wave ◀── Select Upgrade
```

---

## 🏗️ Technical Architecture

A **React 19** UI shell manages overlays, HUD telemetry, settings, and touch controls while bridging seamlessly into a **Phaser 4** game loop:

```mermaid
flowchart LR
    A[React Application] --> B[Game Interface & HUD]
    B --> C[Phaser Game Instance]
    C --> D[IslandScene]
    D --> E[Player]
    D --> F[Enemies]
    D --> G[Boss]
    D --> H[Combat]
    D --> I[Environment]

    subgraph Core Systems & Managers
        S1[EnemyAI]
        S2[WaveManager]
        S3[EnemySpawner]
        S4[CombatSystem]
        S5[UpgradeManager]
        S6[TowerSystem]
        S7[SaveManager]
        S8[SoundManager]
    end
```

### Project Structure
```text
Island-Watch/
├── public/art/                  # Nearest-neighbor pixel-art sprites & tilemaps
├── scripts/
│   ├── verifyGame.ts            # Automated gameplay & system verification checks
│   └── buildMobileHtml.mjs      # Single-file offline mobile HTML bundler
├── src/
│   ├── components/              # React HUD, Modals, Settings, MobileControls
│   └── game/
│       ├── assets/              # AssetCatalog & AssetStorage (public/art + IndexedDB fallback)
│       ├── entities/            # Player, Enemy, Boss
│       ├── managers/            # AssetManager, SaveManager (localStorage), SoundManager
│       ├── scenes/              # IslandScene
│       ├── systems/             # CombatSystem, EnemyAI, EnemySpawner, TowerSystem, UpgradeManager, WaveManager
│       └── world/               # WorldCollision & island boundaries
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🚀 Run & Build Locally

### Prerequisites
- **Node.js** (LTS recommended)

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Production Build & Preview
```bash
npm run build
npm run preview
```
Open `http://localhost:4173` to play the optimized production build.

### 4. Type Check
```bash
npm run lint
```

---

## 📱 Mobile & Standalone Options

- **Play in Mobile Browser:** Deploy the `dist/` folder to static hosting (e.g., Netlify / Vercel) and open on Android Chrome → **Add to Home screen** for a full-screen app-like experience with built-in touch controls.
- **Single-File Offline Build:** Run `node scripts/buildMobileHtml.mjs` to bundle CSS, JS, and all 32 sprites into a self-contained `Island-Watch-Mobile.html` file.

---

<div align="center">

**Built with ❤️ for Diploma in ICT — Game Development Project**  
*Guide: K. F. Chaudhari · Team: Tanvi Dholakiya, Sneha Jain, Raisha Senjaliya*

</div>
