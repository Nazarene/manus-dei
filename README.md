# Manus Dei — Site Files

Ready to push straight to GitHub Pages. Just commit this whole folder to your repo
(root, or `/docs` if that's how your Pages source is set) — no build step needed.

## What's in here

```
index.html          → the main site (was manus-dei.html)
payment.html         → the payment portal (was manusdei-payment1.html)
css/style.css         → all site styles, extracted from the 3 inline <style> blocks
css/payment.css       → payment page styles
js/main.js            → all site scripts, extracted from the inline <script> blocks
js/payment.js         → payment page script
```

Everything else (fonts, images, hero video, Stripe.js, GSAP, Lenis) still loads from
their original CDNs exactly as before — nothing needed to be self-hosted.

## What changed

**Structure**
- Split the single 3,200-line HTML file into proper `index.html` + `css/style.css` +
  `js/main.js`. Same for the payment page. This alone helps speed: the browser can
  now cache your CSS/JS separately from the HTML, so repeat visits and page-to-page
  navigation don't re-download the same ~70KB of styles and scripts every time.
- Fixed two stale internal links that still pointed at old filenames
  (`Manusdei47.html`, `manusdei-payment.html`) — both now correctly point to
  `index.html` / `payment.html`.

**Performance — the sluggishness**
- **Found the main culprit:** the 360° tour had a `requestAnimationFrame` loop that
  ran forever, all the time, even if you never scrolled anywhere near that section.
  That's constant CPU (and battery, on laptops/phones) burn for the entire time
  someone has the tab open. Fixed it to only run while that section is actually
  on-screen, using an `IntersectionObserver`.
- All the CDN scripts (GSAP, ScrollTrigger, Lenis, Formspree) now load with `defer`,
  so they never block the page from rendering while they download.

## About the payment page — please read

Per your call, I left the payment flow itself untouched for now. But worth flagging
clearly since it affects real money: **the current Stripe integration never actually
charges the card.** It calls `stripe.createPaymentMethod()`, which only verifies the
card and gets a token — it does not create a charge. Right now, a customer sees a
"payment successful" confirmation and you get an email with their masked card
number, but no funds move.

Real charging needs a backend — a small serverless function that takes the payment
method token and creates a Stripe PaymentIntent server-side (your secret key can
never live in browser JS). Since you're on GitHub Pages, that'd mean either:
- A small function hosted elsewhere (Cloudflare Workers, Vercel, Netlify) that this
  page calls, or
- Switching to Stripe Payment Links / Checkout, which handles the whole charge
  without you needing to run a backend at all.

Happy to build either route whenever you're ready — just say the word.
