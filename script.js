const form = document.querySelector('#orderForm');
const message = document.querySelector('#formMessage');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button');
  const data = Object.fromEntries(new FormData(form));
  button.disabled = true;
  button.textContent = 'كنصيفطو الطلب ديالك…';
  message.textContent = '';
  message.className = 'form-message';
  try {
    const response = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    form.reset();
    message.textContent = '✅ شكراً! توصلنا بالطلب ديالك وغادي نعيطو ليك قريب باش نأكدوه.';
    message.classList.add('success');
  } catch (error) {
    message.textContent = error.message || 'ما قدرناش نصيفطو الطلب. عاود حاول من بعد شوية.';
    message.classList.add('error');
  } finally {
    button.disabled = false;
    button.innerHTML = 'أكد الطلب ديالي <span>←</span>';
  }
});
