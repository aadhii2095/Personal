const header = document.querySelector('#header');
const updateHeader = () => header.classList.toggle('solid', window.scrollY > 80);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
const menu = document.querySelector('.menu-button');
const mobileNav = document.querySelector('.mobile-nav');
menu.addEventListener('click', () => { const open = mobileNav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
mobileNav.addEventListener('click', event => { if (event.target.closest('a')) { mobileNav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });
const notice = document.querySelector('.notice');
let noticeTrigger;
document.querySelectorAll('[data-notice]').forEach(button => button.addEventListener('click', (event) => { event.preventDefault(); notice.querySelector('p').hidden = button.dataset.notice === 'Coming Soon'; noticeTrigger = button; document.querySelector('#notice-title').textContent = button.dataset.notice; notice.hidden = false; notice.querySelector('.close').focus(); }));
function closeNotice() { notice.hidden = true; if (noticeTrigger) noticeTrigger.focus(); }
notice.querySelector('.close').addEventListener('click', closeNotice);
notice.addEventListener('click', event => { if (event.target === notice) closeNotice(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !notice.hidden) closeNotice(); });
(() => { const dialog = document.getElementById('site-search'); const input = document.getElementById('search-query'); const results = document.getElementById('search-results'); const entries = Array.from(document.querySelectorAll('main section[id], main article[id]')); function renderSearch() { const q = input.value.trim().toLocaleLowerCase(); results.replaceChildren(); if (!q) { const p = document.createElement('p'); p.textContent = 'Type to search the collections, services and stories on this page.'; results.append(p); return; } const matches = entries.filter(el => el.innerText.toLocaleLowerCase().includes(q)); if (!matches.length) { const p = document.createElement('p'); p.textContent = 'No matching sections found.'; results.append(p); return; } matches.forEach(el => { const a = document.createElement('a'); const heading = el.querySelector('h1,h2,h3'); a.textContent = heading ? heading.innerText.replace(/\s+/g, ' ').trim() : el.id; a.href = '#' + encodeURIComponent(el.id); results.append(a); }); } document.addEventListener('click', event => { const trigger = event.target.closest('[data-notice="Search"]'); if (!trigger) return; event.preventDefault(); event.stopImmediatePropagation(); input.value = ''; renderSearch(); dialog.showModal(); input.focus(); }, true); input.addEventListener('input', renderSearch); results.addEventListener('click', event => { if (event.target.closest('a')) dialog.close(); }); })();
const bookingDialog = document.getElementById('booking-dialog');
const bookingForm = document.getElementById('booking-form');
document.addEventListener('click', event => {
        const trigger = event.target.closest('[data-notice="Book an appointment"]');
        if (!trigger) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        bookingDialog.showModal();
}, true);
bookingForm.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(bookingForm); const message = ['Appointment request', 'Name: ' + data.get('name'), 'Email: ' + data.get('email'), 'Preferred date: ' + data.get('date'), 'Notes: ' + (data.get('notes') || '')].join('\n'); window.location.assign('https://wa.me/918825920549?text=' + encodeURIComponent(message)); });