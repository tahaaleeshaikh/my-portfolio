# Shahmeer Rabbani — Portfolio

Personal portfolio of a React Native developer: a single page with an introduction, skills, work history, mobile app projects and a contact form.

## Built with

- React 19 and Vite 8
- Tailwind CSS 4
- Framer Motion (animations) and Lenis (smooth scrolling)
- React Router 7
- Lucide icons
- EmailJS (contact form)
 
## Run it locally

```bash
npm install        # or: yarn
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds to `dist/` with the page pre-rendered as HTML |
| `npm run preview` | Serves the built site |
| `npm run lint` | Checks the code |

The repository has both `package-lock.json` and `yarn.lock`. If you add a package, update both.

## Contact form (EmailJS)

Without any settings, the form opens the visitor's email app with the message filled in. To send messages straight from the page:

1. Create an account at [emailjs.com](https://www.emailjs.com).
2. Under **Email Services**, connect your Gmail and note the **Service ID**.
3. Under **Email Templates**, create a "Contact Us" template and note the **Template ID**.

   | Template field | Value |
   |---|---|
   | To Email | your email address |
   | From Name | `{{name}}` |
   | Reply To | `{{email}}` |
   | Subject | `Contact Us: {{title}}` |
   | Content | `{{name}}`, `{{time}}`, `{{message}}` |

4. Copy the **Public Key** from the **Account** page.
5. Copy `.env.example` to `.env.local` and fill it in:

   ```
   VITE_EMAILJS_SERVICE_ID=
   VITE_EMAILJS_TEMPLATE_ID=
   VITE_EMAILJS_PUBLIC_KEY=
   ```

6. Restart the development server and send a test message.

The form also sends `{{subject}}` if you prefer it to `{{title}}`. The public key is visible in the built site, which is expected. Never add the EmailJS private key to this project. `.env.local` is ignored by Git.

**Optional auto-reply:** create a second template addressed to `{{email}}`, then select it in the Contact Us template's **Auto-Reply** tab. Leave `{{message}}` out of it, so the form can't be used to send other people's text from your account.

## Deploying

Add these environment variables in your hosting settings, then deploy:

| Variable | Purpose |
|---|---|
| `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | Contact form |
| `SITE_URL` | Public address of the site, for example `https://example.com`. Used for the canonical URL, sitemap and social share image |

Build command: `npm run build`. Output folder: `dist`.

## Updating content

| To change | Edit |
|---|---|
| Projects | `src/data/projects.js` (set `published: false` to hide one) |
| Skills and education | `src/data/skills.js` |
| Work history | `src/data/experience.js` |
| Introduction | `src/sections/Hero.jsx` and `src/sections/About.jsx` |
| Scrolling tech names | `src/components/TechMarquee.jsx` |
| Resume | `public/Shahmeer_Rabbani_Resume.pdf` |
| Page title and description | `index.html` |

Project screenshots go in `public/assets/`.

The email address appears in `Hero.jsx`, `Contact.jsx` and `Footer.jsx`, so change all three together, and the EmailJS template too.

## Project layout

```
public/            Images, resume, favicon, robots.txt
scripts/build.mjs  Build with pre-rendering and SEO files
src/
  components/      Navbar, Footer, Logo, cards, popup and animation helpers
  sections/        Hero, About, Skills, Experience, Projects, Contact
  data/            Projects, skills, experience
  pages/Home.jsx   Order of the sections
  lib/lenis.js     Shared smooth-scroll handle
  entry-server.jsx Used by the build to pre-render the page
  index.css        Global styles and animations
index.html         Page title, meta tags and fonts
```

Animations and smooth scrolling are reduced for visitors who turn on "reduce motion".
