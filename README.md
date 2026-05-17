# 🍭 YAATHRA'S SWEET 18 // CANDYLAND EXTRAORDINAIRE 🍭

Welcome to a colossal, maximalist, and absolutely extra birthday experience created celebrating **Yaathra's 18th Birthday**! This website is a hyper-saturated, bright, and joyful digital candy store flanked by giant candy canes and packed with bouncing, jiggling animations, nonstop falling sprinkles, and interactive synthesizers.

---

## 🎨 Sweet Interactive Attractions

### CENTRAL: The Melted Chocolate Dripping Sign
- **Dripping Title**: Yaathra's name is rendered in heavy, delicious melted milk chocolate (`#4e342e`) outlined in shiny white cream.
- **Sugar Sprinkles**: Absolute multi-colored sugar sprinkles overlay the letters.
- **Liquid Drips**: Droplets of rich chocolate hang from the sign, slowly extending and dripping down using organic CSS scaling animations.

### STAGE 01: Our Sweet 6-Scoop Love Tower!
- **Stacked Tower**: A giant waffle cone supporting a stack of **six massive, differently-textured ice cream scoops** celebrating romantic aspects of her and your relationship:
  1. 🍇 **OUR SWEET FUTURE SCOOP** (Celebrating your shared future and dreams)
  2. 🍊 **YOUR GORGEOUS SMILE SCOOP** (Celebrating how her smile melts your heart)
  3. 🍏 **OUR INSIDE JOKES SCOOP** (Celebrating late-night giggles and memories)
  4. 🍌 **YOUR WARMEST HEART SCOOP** (Celebrating her kind, beautiful, and warm soul)
  5. 🍬 **YOUR BRILLIANT MIND SCOOP** (Celebrating her creativity, wisdom, and daily inspiration)
  6. 🍓 **MY PURE LOVE BASE** (The foundation of your heart, packed with 100% devotion and butterflies)
- **Squishy Jiggles**: Hovering any scoop triggers a satisfying, wobbly deformation jiggle (`scoop-jiggle`) and scans its custom flavor ingredients and stats (HP, Joy, and Energy bars) inside the sugar plaque.

### STAGE 02: Kinder Joy Love Blasts!
- **Wrapper Splitting**: 2 golden-foil Kinder Joy eggs bobbing on click.
- **Candy Explosions**: Clicking an egg splits the wrapper in half, plays a synthesized squishy "bubble pop," and fires **40+ flying candy shapes** (circles, jellybeans, and streamers) spinning and bouncing across the screen!
- **Destiny Scroll**: Cracking the eggs slides open a glowing scroll printed on sweet sugar paper containing your deeply affectionate love letters and birthday promises to your girlfriend!

### STAGE 03: Sugar-Paper Wishes wall
- **Frosted Cookie Form**: Submissions styled as giant golden-brown frosted cookies with chocolate inputs.
- **Candy Box Grid**: Messages save persistently in `localStorage` and display as colorful candy wrapper boxes complete with ribbon seals.

---

## 🔊 Romantic Music & Audio Box

This website features a **dual-mode smart music system**:
1. **Remo Birthday BGM (Local)**: The player is configured to play the upbeat, romantic **Remo Birthday BGM** (composed by Anirudh Ravichander).
   * **How to Add It**: Simply download the BGM, rename it to exactly `remo_bgm.mp3`, and place it in this folder (`c:\Users\jayac\Downloads\bday`).
2. **Dreamy Music-Box Synthesizer (Auto-Fallback)**: If the local file is not in the folder yet, it instantly falls back to playing a gorgeous, high-pitched glass arpeggio sequence (C -> G -> Am -> F) using browser-native synthesizers!

---

## 🚀 Running the Candy Console (Local Setup)

Serve the directory locally so that browser storage, audio synthesizers, and canvas animations initialize:

### Option A: Using Python (Simplest)
Open a terminal in the folder `c:\Users\jayac\Downloads\bday` and run:
```bash
python -m http.server 8000
```
Navigate to **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser!

### Option B: Using Node
Open your terminal and run:
```bash
npx -y serve
```
Navigate to the local address outputted in the terminal.

---

## 📂 Source Code Mapping
* **[index.html](file:///c:/Users/jayac/Downloads/bday/index.html)**: Candy cane pillars, sign strings, chocolate name spans, 6 scoops stacked towers, golden foil eggs, and cookie textareas.
* **[style.css](file:///c:/Users/jayac/Downloads/bday/style.css)**: Stripe gradients, chocolate drips, jiggle parameters, waffle clipping cone patterns, and candy wrapper boards.
* **[app.js](file:///c:/Users/jayac/Downloads/bday/app.js)**: Falling sprinkle canvases, cursor candy trails, jiggle listeners, score arrays, scroll displays, and native sine-wave pop synthesizers.
