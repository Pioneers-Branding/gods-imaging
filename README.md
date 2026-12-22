# God's Abode Imaging Healthcare — Homepage Revamp Blueprint

> **Live Client Reference:** [godsabodeimaging.com](https://godsabodeimaging.com/)  
> **Benchmark Inspiration:** [ganeshdiagnostic.com](https://www.ganeshdiagnostic.com/)  
> **Clinic Identity:** God's Abode Imaging Healthcare (*In Association with Medanta Labs*)  
> **Address:** Oodles Skywalk, Unit no F192,193,194,196, 1st Floor, The Commercial Complex, Sector 83, Gurugram, Haryana 122004  
> **Departments:** Radiology, Non-Invasive Cardiology, Neurology, Pathology (`pathology.html`)
>
> **Helpline:** `+91 93113 44414` / `+91 93113 44419` | `godsabodeimaging@gmail.com` / `tulip.suds@gmail.com`

---

## 1. Strict Navigation & Sitemap Architecture

```text
├── Home
├── About
├── Services (Dropdown — 3 Departments Only)
│   ├── Radiology (Ultrasound, Digital X-Rays, FibroScan, Uroflowmetry, OPG, HSG)
│   ├── Non-Invasive Cardiology (ECG, ECHO, Stress ECHO, TMT, DSE, Holter, ABP, PFT)
│   └── Neurology (NCV, EEG, EMG, Sleep Study)
└── Contact
```

---

## 2. Color System (Medical Blue & White + Logo Gold)

Combining Ganesh Diagnostic's bright clinical trust palette with God's Abode's circular emblem colors:

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--royal-blue` | `#2A458B` | Primary medical authority blue (top bar, headings, interactive controls) |
| `--royal-deep` | `#1B2F66` | Deep clinical navy for headings, hover states, and footer |
| `--aqua-blue` | `#2563EB` | Bright clinical blue accent for highlights, icons, and section tags |
| `--ice-bg` | `#F4F8FE` | Clean soft ice-blue surface for alternating sections |
| `--logo-gold` | `#FFD000` | Signature emblem yellow for primary CTAs, badges, and accent borders |
| `--white` | `#FFFFFF` | Clean luminous canvas |

---

## 3. Homepage Section-by-Section Structure

1. **Top Utility Bar & Sticky Glass Navbar:** Clinic address, hours (`Mon – Sun: 9:00 AM – 5:00 PM`), Medanta Labs badge, helpline `+91 93113 44414` / `+91 93113 44419`, logo emblem, and the strict 4-link navigation (`Home`, `About`, `Services ▾`, `Contact`) + `Book Appointment` button.
2. **Hero Banner (Medical Blue & White):** Medanta Labs trust pill, crisp `Plus Jakarta Sans` headline, instant diagnostic test search bar, primary CTAs, and framed suite image (`assets/hero-clinic.jpg`) with a single glassmorphic overlay card.
3. **About Snapshot:** Reception lounge visual (`assets/about-clinic.jpg`), Medanta Labs coordination overview, and 3 clean metrics (`18+ Specialized Tests`, `3 Clinical Wings`, `Same Day Timely Reports`).
4. **3 Signature Service Cards + Interactive Detail Drawer:** Cards for **Radiology**, **Non-Invasive Cardiology**, and **Neurology** paired with an expandable detail panel showing every test and instant `Book →` action.
5. **Preventive Care & Home Sample Collection:** Deep royal-blue showcase for **Medanta Labs Health Check-ups** and **Doorstep Home Sample Collection** with `assets/diagnostic-suite.jpg`.
6. **Why Choose Us:** 4 clean pillars (*Medanta Labs Quality*, *Modern Equipment*, *Minimal Wait Times*, *Timely Digital Reports*).
7. **Verified Google Reviews:** Authentic patient testimonials from Sector 83 & New Gurugram.
8. **Contact, Appointment Desk & Footer:** Clinic coordinates, hours, interactive appointment booking form, and a clean 4-column footer matching the exact sitemap.

---

## 4. Tech Stack & Animations

- **Stack:** Semantic HTML5, modular CSS3 (`css/styles.css`), Vanilla JS (`js/main.js`), and **GSAP 3 + ScrollTrigger** (with automatic fallback if offline).
- **Preview Locally:** Open `index.html` in a browser or run `npx serve .` in `e:\gods-imaging`.
