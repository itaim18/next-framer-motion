# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Astro + MDX + the vanilla `motion` library, fully static, deployed on the existing Vercel project behind itaimiz.com. Replaces the 2023 Next 14 app (built on branch `redesign`, merged to `main` after preview review). Chosen because the site is static content with a couple of interactive islands; the user said the stack "could be completely different, just same address".

## Users

No single primary audience; all four must find their proof within one scroll:

- Tech leads and hiring managers at robotics, computer-vision and edge-AI companies: want shipped systems, real hardware, numbers.
- The research community: paper, code, models, data, BibTeX.
- Recruiters skimming: title, experience timeline, CV.
- People who follow Itai's LinkedIn posts and talks (3k+ followers): talks, project write-ups.

Many arrive from the LinkedIn app on a phone.

## Product Purpose

Personal site of Itai Mizlish, ML & Computer Vision Engineer, replacing a 2023 frontend-developer portfolio. Success: within seconds a visitor knows Itai builds real-time perception for robots and edge hardware, sees proof, and can email him or download his CV.

## Positioning

"Building perception systems that see and decide in real time." The proof nobody else can copy: depth estimation running at 27 FPS on a Raspberry Pi 5 + Hailo-8L whose int8 output matches float, and a robot that maps, plans and drives on it; real2sim2real work with Gaussian splats and Isaac; edge AI shipped in industry.

## Operating Context

Visitors come from LinkedIn posts, the arXiv paper, GitHub READMEs, talk recordings and the CV. The site is read, not operated: one scrolling home, then a deep page per project or post.

## Capabilities and Constraints

- Structure: one scrolling home (opener, featured work, experience, talks, writing, contact) plus a deep page per featured project and per post.
- English only.
- First screen is name-first and typographic: name, title, tagline, a few links. No hero media.
- Signature interaction: an RGB ↔ depth scrubber (real camera frame over the Hailo depth map) on the DANIEL page, with a small teaser on home.
- DANIEL page tells the story (problem → insight → robot driving, clips, key numbers) and links out to the existing project page for paper, code, models and BibTeX.
- Contact: mailto `itaimizlish@gmail.com` + LinkedIn. No form, no backend.
- No availability or open-to-work signal anywhere (LinkedIn's is recruiters-only on purpose).
- Disclosure: Algolight and Tehiru entries reproduce Itai's LinkedIn text and nothing more; no internal project, client, product or customer names.
- Removed from the old site: Ask-AI chat, Flex lesson, Doctor Who bits, web-dev-era projects, ML studies, Meshtasticator, open-source PR list, Rocky AI, the October 7 post.
- Domain itaimiz.com stays.

## Brand Commitments

- Name: Itai Mizlish. Title: ML & Computer Vision Engineer.
- Tagline, in Itai's own words: "Building perception systems that see and decide in real time."
- Must not feel like a generic dev portfolio (gradient blobs, glass cards, tech-logo walls, "Hi I'm X 👋" energy) or too academic (dense, paper-like lab page).

## Evidence on Hand

Featured work:

1. **Seeing to Drive / DANIEL** (flagship, M.Sc. thesis with Prof. Boaz Ben-Moshe, Ariel University). arXiv 2611.32718; code github.com/itaim18/DANIEL; project page itaim18.github.io/seeing-to-drive; Hugging Face model itaimizlish/daniel-student-depth and datasets daniel-yard-depth, daniel-real-drives. Numbers from the paper: 27.1 FPS on Hailo-8L, 24.5M-parameter attention-free student, int8 vs float r = 0.99993, 91% of softmax weights below one int8 step, 8.2 of 10 goals reached without contact (real board in the loop), 25% faster than Depth Anything V2-Small. Media: `~/Desktop/DANIEL_FINAL/videos/` (promo 61 s, phone 9:16, park drive stereo vs network, lab missions, day vs night, Pi-in-the-loop, depth on the chip), teaser gif in the DANIEL repo, defense deck in `~/Desktop/DANIEL_FINAL/defense/`.
2. **Isaac Lab RL cone-rover**: single RGB frame + requested colour → steering and speed, trained with RL inside a photogrammetric scan of a real yard; one network handles red/green/blue; search behaviour emerged when the cone is hidden. Source: Itai's LinkedIn post. Media still to locate.
3. **Gaussian Splatting → Isaac Sim data pipeline**: real-world scenes as simulation environments for robot-vision data and RL (thesis period). Source: LinkedIn post.
4. **Avata 360 reconstruction viewer**: itaim18.github.io/avata360-viewer (splats, meshes, point clouds, flight path).
5. **RPI5 AI Doorlock**: github.com/itaim18/RPI5-AI-Doorlock, video youtu.be/YSktRSgZsw4, existing post `content/rpi5-doorlock.mdx`.
6. **Pi AI Fridge**: github.com/itaim18/PI-AI-fridge, existing post `content/rpi5-fridge.mdx`.

Talks: STATE16 Physical AI webinar, "Nobody builds the sim anymore" (youtu.be/q1AbvlfewmQ); M.Sc. thesis defense, Ariel University; Doorlock tutorial video.

Experience (from LinkedIn):

- Machine Learning and Algorithm Engineer, Algolight ltd, May 2026 – present.
- Research and Development Engineer (part-time), K&CG Lab, Nov 2024 – present.
- Machine Learning Engineer, Tehiru Aerial Systems, Jun 2025 – Feb 2026.
- Full Stack Developer (part-time), StartAch, Mar – Oct 2023.
- Software Engineer (self-employed), Jun 2022 – Oct 2023.

Education: M.Sc. Computer Science, Ariel University, 2026 (defended). B.Sc. institution: open, not yet stated.

Headshot: `~/state16-webinar/assets/itai-mizlish.png`. CV: to be generated from the LinkedIn profile (approved).

Absent, never fabricate: testimonials, awards, press, an ICC 2025 paper (unverified, dropped), any metric not in the paper.

## Product Principles

1. Prove, don't claim: every claim sits next to footage, a number, code or the paper.
2. Real hardware, real numbers: the board, the robot and the measurement are the content.
3. Four audiences, one scroll: each finds its proof without hunting.
4. Say only what is public.
