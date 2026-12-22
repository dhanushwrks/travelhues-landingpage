for (const form of document.querySelectorAll('form[data-kind]')) {
  const note = form.querySelector('[role=status]');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const kind = form.dataset.kind;
    const finish = () => {
      note.className = 'done';
      note.textContent = kind === 'tester' ? 'You are on the list. We will email you when it is your turn to test.' : 'Thank you. Your message reached us.';
      form.replaceChildren(note);
    };
    if (data.website) return finish(); // people never see this field
    button.disabled = true;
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
  });
}
