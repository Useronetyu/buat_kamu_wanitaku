# Bloom Of Love

Build and refine a 3-Step Romantic Journey web application. Ensure full mobile-first responsiveness, flawless UI/UX, and highly luxurious visual aesthetics.

Global Design & Atmosphere:

- Aesthetics: Deep romantic midnight blue/violet backdrop (#0b0f19 to #1a102f) with glowing particles, soft starfield twinkle, delicate floating petals, refined glassmorphism, and elegant modern typography.

- Background Audio Logic (Hidden YouTube Audio): Remove any visible "Musik On/Off" toggle buttons. Embed the song "Penjaga Hati" (YouTube link: https://youtu.be/pp1kLRmBabs?si=CuD3a3ArIVL1kHIK) as a hidden/invisible iframe. Bind the `play()` function to the VERY FIRST user interaction (tapping the Red Rose in Step 1). The music must continue playing seamlessly in the background across all 3 steps.

3-Step Flow Architecture:

Step 1: The Blooming Red Rose (Halaman Awal)

- Visual: A gorgeous, realistic red rose bud in the center of the screen. Make the rose color a vibrant, glowing ruby-red (hyper-saturated crimson) so it visually pops against the dark background. Use a rich, deep green for the stem.

- Text & Prompt: "Sentuh Bunganya untuk Mekar 🌹" (with a gentle glowing pulse effect). NO skip button.

- Interaction: When tapped, instantly trigger the hidden background music to play. Simultaneously, the red rose naturally and smoothly blossoms petal by petal with a soft radiant glow and shimmering red-pink sparkle effects.

- Transition: Once fully in bloom, automatically fade out smoothly into Step 2.

Step 2: The Sunlit Sunflower & Greeting (Halaman Kedua)

- Visual: A warm, bright sunflower gracefully blooms from the center with golden yellow petals and a rich brown seed center, surrounded by warm golden firefly-like particles.

- Greeting Message: As the sunflower blooms completely, display an intimate greeting: "Hai cantiknya aku ✨🌻 Bunga matahari ini lambang kehangatan kamu yang selalu bikin aku semangat."

- Transition: After the sunflower finishes blooming and the greeting is shown, automatically and seamlessly transition into Step 3.

Step 3: The Enhanced "Emergency Happiness Box" (Halaman Ketiga)

Create a modern glassmorphic dashboard:

1. Header:

   - Title: "Emergency Happiness Box 💌"

   - Subtitle: "Bunga-bunga ini nggak akan layu, sama kayak rasa sayangku pas lagi fokus berjuang."

2. "Open When..." Interactive Cards:

   - Redesign into luxurious glowing frosted glass tiles with soft gradient hover/tap states and custom icons:

     a. "💌 Kamu Lagi Kangen Aku" -> Modal shows a reassuring love note.

     b. "🌧️ Kamu Lagi Overthinking / Capek" -> Modal shows a calming, comforting message.

     c. "🌙 Kamu Susah Tidur Malam Ini" -> Modal shows a soothing bedtime lullaby.

     d. "✨ Kamu Merasa Nggak Cukup Baik" -> Modal shows deep pride and support.

3. URGENT UI BUG FIX (Modal Positioning):

   - Modals must NEVER get cut off or flow with the document scroll. You must mount the modal overlay to the root/viewport.

   - Set the modal overlay container strictly to: `position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; z-index: 99999; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px);`.

   - Ensure the modal card itself has `max-width: 90%; max-height: 80vh; overflow-y: auto;` so it is ALWAYS perfectly centered in the middle of the mobile screen.

   - Modals must feature smooth scale-in animations and a stylish "Tutup 🤍" button.

4. "Virtual Hug & Compliment" Interactive Button:

   - A radiant gradient button: "💖 Tekan Kalau Butuh Pelukan / Kata Manis".

   - Sequence on click: 

     1. Automatically smooth-scroll the window down to ensure the message area is perfectly in the center of the viewport.

     2. Reveal a randomized romantic compliment with an elegant, delayed scale-and-fade animation.

     3. Trigger a shower of confetti and floating heart animations.

Ensure all transitions are lag-free and the modal works perfectly on mobile screens.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/47fb7fe9-a150-46d0-a116-3847022a5cbb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
