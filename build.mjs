import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { business, db, email, site } from './config.mjs';

const list = (...items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const part = (title, ...body) => `<section><h2>${title}</h2><div>${body.map((b) => (b.startsWith('<') ? b : `<p>${b}</p>`)).join('')}</div></section>`;
const attrs = (kind) => `data-kind="${kind}" data-url="${db.url}" data-key="${db.key}" method="post"`;
const trap = '<div class="trap" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off" aria-label="Leave empty"></div>';
const join = (id) => `<form class="join" ${attrs('tester')}><label for="${id}">Your email</label><div class="row"><input id="${id}" name="email" type="email" required maxlength="200" autocomplete="email" placeholder="you@example.com"><button class="btn">Join the waitlist</button></div>${trap}<p class="small">We use it only to invite you and tell you about the test. <a href="/privacy">Privacy</a></p><p role="status"></p></form>`;
const disclosure = 'Travelhues may earn a commission when you book through partner links, at no extra cost to you.';

const page = (path, title, description, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${site}${path}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${site}${path}"><meta property="og:image" content="${site}/share.png"><meta name="theme-color" content="#f0eeea"><link rel="icon" href="/icon.png"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400&family=Geist:wght@400;500&family=Geist+Mono:wght@400&display=swap"><link rel="stylesheet" href="/style.css"></head><body><header><div class="in top"><a href="/" aria-label="Travelhues home"><img src="/logo.png" alt="Travelhues" width="614" height="152"></a><nav><a href="/#how">How it works</a><a href="/#features">Features</a><a href="/#questions">Questions</a><a href="/about">About</a></nav><a class="btn" href="/#join">Join waitlist</a></div></header><main>${body}</main><footer><div class="in"><p>${business || 'Travelhues'}, a trip planner for people travelling from India. ${disclosure}</p><ul><li><a href="/about">About</a></li><li><a href="/partners">For partners</a></li><li><a href="/contact">Contact</a></li><li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li></ul></div></footer><script src="/form.js" defer></script></body></html>`;
const read = (path, title, lead, ...parts) => [path, page(path, `${title} · Travelhues`, lead, `<article class="in read"><h1>${title}</h1><p class="intro">${lead}</p>${parts.join('')}</article>`)];
const phone = (name, alt, h) => `<div class="phone"><img src="/${name}.webp" alt="${alt}" width="540" height="${h}"></div>`;

/** Contour lines, like a map of the coast, drawn at build time. */
const waves = (w, h, count, colour) => {
  let out = '';
  for (let i = 0; i < count; i++) {
    let d = '';
    for (let x = 0; x <= w; x += 40) {
      const bend = Math.exp(-(((x - w * 0.66) / (w * 0.24)) ** 2));
      const y = (h / (count - 1)) * i + Math.sin(x / 190 + i * 0.16) * 24 + Math.sin(x / 83 + i * 0.05) * 7 - bend * (i - count / 2) * (h / count) * 0.45;
      d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
    }
    out += `<path d="${d}"/>`;
  }
  return `<svg class="waves" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${colour}" aria-hidden="true">${out}</svg>`;
};
/** What the booking card says, as a picture: each booking sits on its day. */
const days = [['Sat 6', 'Flight', 0, 1], ['Sat 6', 'Stay, 2 nights', 0, 2], ['Mon 8', 'Ferry', 2, 1], ['Mon 8', 'Stay, 1 night', 2, 1], ['Tue 9', 'Boat trip', 3, 1]];
const calendar = `<svg class="art" viewBox="0 0 360 330" role="img" aria-label="Bookings placed on the days of a trip" font-family="Geist, sans-serif" font-size="15">${['Sat 6', 'Sun 7', 'Mon 8', 'Tue 9'].map((d, i) => `<text x="${i * 90 + 6}" y="18" fill="#4d4c47">${d}</text><path d="M${i * 90 + 1} 32V326" stroke="#c0b9aa"/>`).join('')}${days.map(([, name, day, span], i) => { const wide = Math.max(span * 90 - 8, name.length * 7 + 22); const x = Math.min(day * 90 + 4, 358 - wide); return `<rect x="${x}" y="${44 + i * 56}" width="${wide}" height="44" rx="14" fill="${i === 4 ? '#c8321f' : i % 2 ? '#191b18' : '#fff'}"/><text x="${x + 13}" y="${71 + i * 56}" fill="${i === 4 || i % 2 ? '#fff' : '#121212'}">${name}</text>`; }).join('')}</svg>`;

const home = `<div class="hero">${waves(1440, 760, 30, '#d6d1c7')}<div class="in"><div class="say"><p class="tag">In testing now</p><h1>Your whole trip, planned in one place.</h1><p>Travelhues builds a day-by-day plan, keeps every booking with it, and tells you what to sort out before you fly. Made for people travelling from India, starting with Thailand.</p><div id="join">${join('email-top')}</div></div>${phone('overview', 'A Thailand trip in the Travelhues app: Bangkok, Krabi and Phi Phi, with what is booked and what is left', 1035)}</div></div>
<section class="band"><div class="in"><p class="lead">A trip usually lives in ten tabs, three chats and a folder of tickets. Travelhues puts the plan, the bookings and the paperwork on the day you need them.</p></div></section>
<section id="how" class="band"><div class="in"><p class="tag gap">How it works</p><h2>From an idea to the airport.</h2><ol class="steps">
<li><h3>Tell us the trip</h3><p>Where, when and who is coming. Not sure of the dates? Give us a month.</p></li>
<li><h3>Get a plan and change it</h3><p>Each day comes with places, food and the travel between them, on a map. Move anything.</p></li>
<li><h3>Go with everything in one place</h3><p>Bookings, tickets and entry rules sit next to the day you need them.</p></li></ol></div></section>
<section id="features"><div class="in build"><div><p class="tag">What it does</p><h2>Plan it, book it, be ready.</h2><p>Thailand is ready first. More countries follow.</p></div><div class="stack">
<article class="card"><div><p class="tag">The plan</p><h3>A plan for each day, not a list of links</h3><p>Say where, when and who is coming. Travelhues drafts the days with places, food and travel between stops.</p><ul class="points"><li>Move things, add your own, or ask the assistant</li><li>Start from a ready-made trip and make it yours</li><li>Invite the people you travel with to see it and add to it</li></ul></div>${phone('days', 'Day by day plan for Chiang Mai and Pai', 1011)}</article>
<article class="card dark"><div><p class="tag">Before you go</p><h3>Know what to do before you fly</h3><p>For Indian passports, each with a date to do it by. We link to the official sites and show the day we last checked.</p><ul class="points"><li>Entry rules, passport validity and arrival card</li><li>Cash, insurance and a phone connection</li></ul></div>${phone('before', 'Before you go list with Thailand entry rules for Indian passports', 1035)}</article>
<article class="card sand"><div><p class="tag">Bookings</p><h3>Every booking on the right day</h3><p>Paste a confirmation email or add the ticket. It lands on its day, with the code at hand.</p><ul class="points"><li>Something still open? We show partner sites with your place and dates filled in</li><li>You see their live price and book with them</li></ul></div>${calendar}</article>
</div></div></section>
<section class="band"><div class="in"><p class="tag gap">Also in the app</p><h2>The small things that save a trip.</h2><div class="also">
<div><h3>An assistant that asks first</h3><p>Ask for a slower day or a vegetarian dinner. It suggests the change, you choose, and you can undo it.</p></div>
<div><h3>One plan for the group</h3><p>Invite friends or family with a link. Decide who can edit and who can only look.</p></div>
<div><h3>A place for the ideas</h3><p>Share a reel, a post or any link into your trip, so it is there when you plan the day.</p></div></div></div></section>
<section class="band next"><div class="in"><p class="tag gap">What comes next</p><p class="lead">Turn the reels you saved into places on your map. Start from trips that travel creators really made. And more countries after Thailand.</p></div></section>
<section id="questions" class="band"><div class="in"><p class="tag gap">Questions</p><h2>Good to know.</h2><div class="faq">${[
  ['When can I use it?', 'We are testing now and inviting people from the waitlist in small groups. We will not promise a date until we are sure of it.'],
  ['Does it cost anything?', 'Joining the waitlist and the test is free.'],
  ['Which phones?', 'Android and the web first. Tell us on the <a href="/contact">contact page</a> if you use an iPhone, so we know how many people are waiting for it.'],
  ['Which countries?', 'Thailand first, with entry rules for Indian passports. We would like to get one country right before we add the next.'],
  ['Do you sell flights or hotels?', 'No. You book with travel sites you choose, and keep the booking in your trip. Already booked? Paste the confirmation or add the ticket.'],
  ['Who can see my trip?', 'You, and the people you invite. More in our <a href="/privacy">privacy policy</a>.'],
].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="end">${waves(1440, 620, 26, '#34372f')}<div class="in"><div><p class="tag">Waitlist</p><h2>Help us test it.</h2><p>Travelhues is an Android app and website in testing. It is not in the app stores yet. Join the waitlist and we will invite people in small groups.</p></div><div>${join('email-end')}<p class="small">Travel brand? See <a href="/partners">for partners</a>. Creator? <a href="/contact">Write to us</a>.</p></div></div></section>`;

const pages = [
  ['/', page('/', 'Travelhues: your whole trip in one place', 'Plan a trip day by day, keep every booking in it, and know what to do before you fly. In testing: join the waitlist.', home)],
  read('/about', 'About Travelhues', 'A trip planner for people travelling from India, on the web and as an app for Android. It is in testing.',
    part('Why we are making it', 'Planning a trip abroad means jumping between saved reels, travel sites, group chats and visa pages. The ideas are in one place, the tickets in another, and nobody is sure what is left to do. We want one place that holds the trip from the first idea to the flight home.'),
    part('What it does', list('Builds a day-by-day plan from where you want to go, when, and who is coming.', 'Keeps flights, stays, activities and tickets next to the day you need them.', 'Lists what to sort out before you go, with links to the official sites.', 'Lets the people you travel with see the plan and add to it.')),
    part('Where bookings happen', 'We do not sell flights, rooms or tours. When something in your plan is still open, we show partners that sell it. You see their live prices and book on their site.'),
    `<section id="partner-links">${part('Partner links', 'Some of those sites pay us a commission when you book, and your price stays the same. A note stands next to those links. You can always book somewhere else and add the ticket to your trip.')}</section>`,
    part('What we do not do', list('We do not copy prices or reviews from partners.', 'We do not invent ratings.', 'We do not open a partner’s page unless you tap it.')),
    part('Where we are now', 'Travelhues is new and being tested, starting with trips to Thailand. While we test, some creator profiles in the app are samples made by us.'),
    business ? part('Who runs it', `Travelhues is run by ${business}.`) : ''),
  read('/partners', 'For partners', 'Travelhues helps people from India plan trips abroad. We show travel sites at the point where a traveller still needs to book something.',
    part('Who uses it', 'People travelling from India as couples, families and groups of friends, starting with trips to Thailand. The app and website are in testing, with a waitlist open.'),
    part('Where you would appear', list('Next to the day or the part of the trip that is still open: flights, stays, activities, or what to arrange before flying.', 'With the place and dates filled in where your site allows it, so the traveller lands on the right page.')),
    part('How we treat your brand', list('Your site opens only when a traveller taps. No pop-ups and no automatic redirects.', 'Links that can earn us money are marked.', 'We do not copy your prices or reviews, or invent any.', 'We do not run search ads on your name.')),
    part('Talk to us', 'Send us your programme details or questions on the <a href="/contact">contact page</a>.')),
  read('/contact', 'Contact', 'Questions, partnerships, corrections and privacy requests all come to the same place.',
    email ? part('Email', `<p><a href="mailto:${email}">${email}</a></p>`) : '',
    part('Send a message', `<form ${attrs('contact')}><div><label for="c-name">Name</label><input id="c-name" name="name" required maxlength="80" autocomplete="name"></div><div><label for="c-email">Email</label><input id="c-email" name="email" type="email" required maxlength="200" autocomplete="email"></div><div><label for="c-text">Message</label><textarea id="c-text" name="message" required maxlength="2000" rows="6"></textarea></div>${trap}<button class="btn">Send message</button><p role="status"></p></form>`),
    business ? part('Business', business) : ''),
  read('/privacy', 'Privacy policy', 'What Travelhues keeps about you, why, and who else sees it. Last updated 22 December 2026.',
    part('On this website', 'If you join the waitlist we keep your email address and the date. If you write to us we keep your name, email and message. We use them to invite you, tell you about the test and answer you. This website sets no cookies of its own. Your browser loads its fonts from Google, which receives your network address.'),
    part('In the app', list('Your account: name, email or phone number, photo, home airport and profile.', 'Your trips: places, dates, who is coming, notes, bookings, booking codes and the tickets you add.', 'What you save, follow and send in messages.', 'Partner links you tap: which partner, from which screen, for which trip, and when.', 'Technical records needed to run the service and stop misuse, such as your network address and errors.')),
    part('Why', 'To plan your trip, keep your bookings in it, share it with the people you invite, keep accounts safe, and fix problems. We do not sell your personal information.'),
    part('Who else sees it', list('People you invite to a trip see that trip, with its bookings and tickets.', 'Companies that run the service for us: Supabase and Amazon Web Services store data, Vercel hosts this website.', 'Google Maps finds places and routes.', 'Google’s Gemini answers when you ask the assistant, or when you ask us to read a ticket.', 'Anyone the law requires us to give it to.')),
    part('Partner links', 'A partner’s page opens only when you tap it. The link carries your search and a random number, not your name or contact details. On their site, their own privacy policy and cookies apply.'),
    part('Your choices', 'Ask us to take you off the waitlist, or for a copy of your data, or to correct or delete it, on the <a href="/contact">contact page</a>. If this policy changes, the new version appears here with its date.')),
  read('/terms', 'Terms', 'The rules for using Travelhues, on the web and in the app. Last updated 22 December 2026.',
    part('A service in testing', 'Travelhues is in testing. Things may change, stop or go wrong. Joining the waitlist does not promise a place or a date. Keep your own copy of your tickets.'),
    part('Using Travelhues', list('Give correct details, and keep your sign-in to yourself.', 'Use it lawfully. Do not break in, overload it, or copy it in bulk.', 'Add only photos, tickets and text that you may share. They stay yours. You let us store and show them so the service works.')),
    part('Plans are help, not a promise', 'Travel times, opening hours, entry rules and cost estimates can change or be wrong, and so can answers from the assistant. Check the official site before you book or fly. Each traveller is responsible for their own passport, visa and insurance.'),
    part('Booking with partners', 'We do not sell travel. When you book on a partner’s site, your contract is with them: price, payment, changes, refunds and the trip itself. We may earn a commission.'),
    part('Ending it', 'You can stop at any time and ask us to delete your data. We can close an account that breaks these terms. Questions go to the <a href="/contact">contact page</a>.')),
];

rmSync('public', { recursive: true, force: true });
mkdirSync('public');
cpSync('static', 'public', { recursive: true });
for (const [path, html] of pages) writeFileSync(`public/${path === '/' ? 'index' : path.slice(1)}.html`, html);
writeFileSync('public/404.html', read('/404', 'That page is not here', 'It may have moved.', '<p><a href="/">Go to the start page</a></p>')[1]);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([p]) => `<url><loc>${site}${p}</loc></url>`).join('')}</urlset>`);
