
## 🛠️ Technical Stack Doc

### 1. The Engine & Framework

* **Primary Framework:** **Phaser 3 (JavaScript/TypeScript)**
* *Why:* It is the gold standard for 2D web games. It handles pixel-perfect rendering, arcade physics, and tilemaps natively.


* **Physics Engine:** **Arcade Physics**
* *Why:* We don't need complex fluid dynamics. Arcade Physics is lightweight and perfect for the "AABB" (Axis-Aligned Bounding Box) collisions required for a Mario/DK clone.



### 2. Frontend & Tooling

* **Bundler:** **Vite**
* *Why:* Lightning-fast Hot Module Replacement (HMR). You tweak the jump height, and the game updates in the browser in milliseconds.


* **Language:** **TypeScript**
* *Why:* Prevents "undefined" errors when you’re managing multiple levels (Museum, Forest, Zootopia).


* **Version Control:** **GitHub / GitLab**

---

### 3. Asset Pipeline (Pixel Art focus)

* **Design Tool:** **Aseprite**
* *Why:* The industry standard for pixel art. It exports "Sprite Sheets" and JSON data that Phaser consumes perfectly.


* **Tilemap Editor:** **Tiled**
* *Why:* Allows us to "paint" the Museum and Zootopia levels visually rather than hard-coding platform coordinates.



---

### 4. Game Architecture (State Management)

To handle the transition between the three milestones, we will use a **Scene-Based Architecture**:

| Scene Name | Responsibility |
| --- | --- |
| `BootScene` | Preloads global assets (loading bars). |
| `MenuScene` | Title screen and level selection. |
| `PlayScene` | The main loop. Dynamically loads the **Museum**, **Forest**, or **Zootopia** JSON map based on progress. |
| `UIScene` | An "Overlay" scene for health, score, and the "Princess in Peril" timer. |

---

### 5. Sound & Music (SFX)

* **Engine:** **Web Audio API** (via Phaser Sound Manager).
* **Formats:** `.ogg` for desktop, `.m4a` for mobile compatibility.
* **Creation:** **8-bit Bfxr** for jump/hit sounds; **Abaia/Beepbox** for chiptune background tracks.

---

### 6. Deployment & Hosting

* **Platform:** **Vercel** or **Netlify**.
* *Why:* Push your code to GitHub, and the game is live at a URL instantly for playtesting.



---

## 📈 Technical Logic: The Gravity Constant

To ensure the "Mario vibe" feels consistent across all three milestones, we define the physics constants globally. If the Museum feels too floaty, we adjust the  constant in one file:

> **Pro Tip:** Set `pixelArt: true` in the Phaser config. This disables anti-aliasing (blurring) and keeps your Museum and Zootopia sprites looking sharp and "crunchy."

---
