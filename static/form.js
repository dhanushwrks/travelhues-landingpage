/** A plane flies from India to Thailand once someone has joined. Drawn and timed in style.css. */
const flight = `<svg class="flight" viewBox="0 0 360 112" aria-hidden="true"><mask id="flown"><path class="reveal" pathLength="1" d="M28 84C100 6 240 2 326 68"/></mask><path class="path" mask="url(#flown)" d="M28 84C100 6 240 2 326 68"/><circle class="from" cx="28" cy="84" r="5"/><g class="to"><circle cx="326" cy="68" r="15"/><path d="m319.500 68.500 4.500 4.500 8.500-9"/></g><path class="plane" d="M15 0 3-3.500-4-12h-4l3.500 9-7 .5L-14-6h-3l1.500 6L-17 6h3l2.500-3.500 7 .5L-8 12h4l7-8.500Z"/><text x="16" y="107">India</text><text x="298" y="107">Thailand</text></svg>`;

for (const form of document.querySelectorAll('form[data-kind]')) {
  const note = form.querySelector('[role=status]');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const kind = form.dataset.kind;
    const finish = () => {
      note.className = 'done';
      const joined = kind === 'tester';
      note.textContent = joined ? 'You are on the list. We will email you when it is your turn to test.' : 'Thank you. Your message reached us.';
      form.replaceChildren(note);
      if (joined) {
        form.classList.add('joined');
        note.insertAdjacentHTML('beforebegin', flight);
      }
      note.tabIndex = -1;
      note.focus({ preventScroll: true });
    };
    if (data.website) return finish(); // people never see this field
    const label = button.textContent;
    button.disabled = true;
    button.textContent = data.message ? 'Sending' : 'Joining';
    note.textContent = '';
    try {
      const response = await fetch(`${form.dataset.url}/rest/v1/site_signups`, {
        method: 'POST',
        headers: { apikey: form.dataset.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ kind, email: data.email.trim(), name: (data.name || '').trim(), message: (data.message || '').trim() }),
      });
      if (response.ok) return finish();
      note.textContent = response.status === 400 ? 'Check the email address and try again.' : 'That did not go through. Please try again in a minute.';
    } catch {
      note.textContent = 'No connection. Check your internet and try again.';
    }
    note.className = 'bad';
    button.disabled = false;
    button.textContent = label;
  });
}

const still = document.querySelector('.still');
still?.addEventListener('click', () => {
  const paused = still.parentElement.classList.toggle('paused');
  still.setAttribute('aria-pressed', paused);
});
