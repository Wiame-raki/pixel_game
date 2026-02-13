

# 🚀 Project: "The Great Retrieval" (v2.0)

## Product Requirements Document (PRD)

### 1. Vision & Hook

A vertical 2D "Pixel-Clamber" game. The core loop is built on high-stakes verticality: every jump brings you closer to love, but one mistake sends you back to the lobby. It combines the **precision of *Donkey Kong*** with the **fluidity of *Mario***.

### 2. The Princess Rescue System (New)

The Princess is not just a static goal; she is a dynamic character with a **Dialogue Randomizer**. Upon collision (Saving her), a speech bubble triggers with three possible tiers of affection:

* **Tier 1 (Casual):** "My Hero! Let's get out of here!"
* **Tier 2 (Heartfelt):** "You're the best, I knew you'd come!"
* **Tier 3 (The Pressure):** "I love you... so, when are you finally gonna propose? 💍"

### 3. Core Mechanics

* **Coyote Time:** 150ms window to jump after leaving a platform.
* **Jump Buffer:** If the player presses "Jump" 100ms before landing, the jump triggers instantly upon impact.
* **Progressive Difficulty:** Hazards move 15% faster per Milestone.

---

# 📖 Game Design Document (GDD)

## 1. How to Play (The "Onboarding" Flow)

* **The Objective:** Reach the top balcony where the Princess is held captive.
* **Movement:** * **Left/Right Arrows (or A/D):** Walk.
* **Space / Z:** Jump. (Hold longer for a higher leap).
* **Up Arrow:** Climb ladders.


* **The Rulebook:**
1. Touching an enemy or projectile costs **1 Heart**.
2. Falling off the bottom of the screen is an **Instant KO**.
3. Reach the Princess before the **Timer** hits zero to win the Milestone.



---

## 2. Milestone Breakdown & Environmental Narrative

| Milestone | Setting | Atmosphere | Princess Dialogue Theme |
| --- | --- | --- | --- |
| **M1: The Heist** | **Museum** | Midnight, security lasers, echoing halls. | "You're so brave! Did you see the T-Rex?" |
| **M2: The Climb** | **Deep Forest** | Rain, mud, swaying vines, wild nature. | "Ugh, my hair is a mess! Take me home!" |
| **M3: The Wild City** | **Zootopia** | Neon, hover-cars, high-tech chaos. | "Finally! Also... when are you gonna propose? 💍" |

---

## 3. Advanced Physics & Feel

We use a **Weighted Gravity Scale** to ensure the jump feels "snappy" rather than "floaty."

**The Jump Formula:**


* **Upward Phase:** `scale = 1.0` (Normal gravity).
* **Downward Phase (Falling):** `scale = 2.5` (Heavy gravity for that satisfying "crunchy" landing).
* **Variable Height:** If the Jump button is released early, we set  immediately to allow for short hops.

---

## 4. Character & Interaction Doc

### **The Protagonist (The Scout)**

* **Sprite Size:**  px.
* **Animation States:** `Idle`, `Run`, `Jump_Up`, `Fall_Down`, `Climb`, `Celebrate`.

### **The Princess (The VIP)**

* **Behavior:** She paces back and forth in a  area at the top.
* **Visual Cue:** When the player is within  of her, her sprite changes from `Distress` to `Joy` (waving).
* **The "Rescue" Sequence:**
1. Player touches Princess.
2. Game freezes for 500ms (Hit-stop effect).
3. Large Pixel-Art Speech Bubble appears with randomized text.
4. Heart particles () explode from the center.



### **The Dialogue Bank**

| Trigger | Text Options |
| --- | --- |
| **Saving M1/M2** | "You're the best!", "My hero!", "I knew you'd save me!", "Let's go!" |
| **Saving M3** | "I love you!", "When are you gonna propose?", "Is that a ring in your pocket?" |

---

## 5. UI/UX Design

* **HUD:** Top-left corner displays three red hearts. Top-right displays a "Love Timer" (counts down).
* **Game Over Screen:** "Don't give up on her!" with a "Try Again" button.
* **Victory Screen:** A polaroid-style snapshot of the Hero and Princess in the current environment (Museum, Forest, or Zootopia).

