const plans = document.getElementById('oferta');
const basicLink = plans.querySelector('[data-checkout-basico]');
const upgrade = plans.querySelector('#plan-upgrade');

basicLink.addEventListener('click', event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  upgrade.showModal();
});

upgrade.querySelector('[data-up-close]').addEventListener('click', () => upgrade.close());
upgrade.addEventListener('click', event => {
  if (event.target !== upgrade) return;
  const { left, right, top, bottom } = upgrade.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    upgrade.close();
  }
});

const urgencyDate = document.querySelector('[data-urgency-date]');
const brasiliaDate = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short' });
function updateUrgency() {
  urgencyDate.textContent = brasiliaDate.format(new Date());
  setTimeout(updateUrgency, 60000 - (Date.now() % 60000));
}
updateUrgency();
