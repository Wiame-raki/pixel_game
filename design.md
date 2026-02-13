
# 🎨 The Visual & Character Design Document

## 1. The Visual DNA (Global)

To maintain the "Mario vibes" while keeping it fresh, we follow the **"Rule of 3 Colors"** per sprite and a **Fixed Palette** (like *Pico-8* or *GameBoy Color*) to ensure the Museum, Forest, and Zootopia feel part of the same universe.

* **Resolution:**  (Standard 16:9 pixel ratio).
* **Tile Size:**  pixels.
* **Sprite Scale:** Characters should be roughly  pixels to feel "tall" but agile.

---

## 2. Character Design: "The Scout"

The hero needs to look "physics-ready."

| Aspect | Design Detail | Vibe |
| --- | --- | --- |
| **Silhouette** | Large head, small body, oversized boots. | Classic 90s platformer. |
| **Color Palette** | Electric Blue vest, White gloves, Red sneakers. | High contrast against any background. |
| **Idle Animation** | A slight "breathe" (2-pixel squash/stretch). | Living, not static. |
| **Run Cycle** | Leaning forward 15°, arms pumping. | High momentum. |

---

## 3. Environment Design: The Three Milestones

### Milestone 1: The Grand Museum

* **Color Palette:** Gold (#FFD700), Deep Maroon (#800000), Marble White (#F2F2F2).
* **Background (Parallax):**
* *Layer 1 (Close):* Display cases with dinosaur bones.
* *Layer 2 (Far):* High arched windows with moonlight.


* **Ground Tiles:** Checkered marble floors.
* **Donkey Kong Element:** The "Boss" stands on a velvet-draped balcony, throwing heavy stone busts or ancient urns.

### Milestone 2: The Whispering Forest

* **Color Palette:** Moss Green (#4A7856), Mud Brown (#5C4033), Firefly Yellow (#E6E200).
* **Background (Parallax):**
* *Layer 1 (Close):* Thick vines hanging from the ceiling.
* *Layer 2 (Far):* Silhouettes of giant redwoods.


* **Ground Tiles:** Grass-topped dirt blocks with occasional mushrooms.
* **Donkey Kong Element:** The "Boss" is perched on a massive hollow stump, rolling giant spiked acorns down wooden ramps.

### Milestone 3: The Neon Zootopia

* **Color Palette:** Cyber Pink (#FF00FF), Electric Cyan (#00FFFF), Asphalt Grey (#2F2F2F).
* **Background (Parallax):**
* *Layer 1 (Close):* Holographic billboards for "Carrot Juice."
* *Layer 2 (Far):* Skyscrapers with glowing animal ears.


* **Ground Tiles:** Sleek metallic grates and glowing neon strips.
* **Donkey Kong Element:** The "Boss" is on a floating hover-platform, dropping "Electric Sheep" or data-cubes.

---

## 4. Animation States (The "Feel")

The "vibe" is in the **Squash and Stretch**. We use a simple multiplier  to modify the sprite scale based on velocity :

* **Landing:** When the player hits the ground, the sprite should "pancake" (squash) for 0.1 seconds.
* **Jump Start:** A brief "anticipation" frame where the character ducks before launching.

---

## 5. UI & "Save the Princess" Feedback

* **The VIP:** The Princess shouldn't just stand there. She needs a **3-frame animation loop**: (1) Help! (2) Waving (3) Crying.
* **The Boss:** Needs a "Victory Laugh" when you lose a life and a "Frustrated Grumble" when you reach a checkpoint.
* **Camera:** Implement a "Camera Lead." When the player runs right, the camera looks 2 tiles ahead so they can see incoming hazards.

