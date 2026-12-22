# travelhues-site

The public website for travelhues.in: what Travelhues does, the tester waitlist and the pages partners ask for. Plain HTML, no dependencies.

- Text and layout: `build.mjs`. Address, email and business name: `config.mjs`. Look: `static/style.css`.
- The moving picture on the home page: `scene.mjs`. Privacy and Terms: `legal.mjs`.
- `npm run build` writes `public/`. Vercel runs the same command.
- Sign-ups and messages go to `site_signups` in Supabase (`db/`). Read them in the Supabase table editor.
