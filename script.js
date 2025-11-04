document.addEventListener('DOMContentLoaded', () => {
  const years = document.querySelectorAll('[id^=year]');
  years.forEach(y => y.textContent = new Date().getFullYear());

  document.querySelectorAll('.hamburger').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.parentElement.querySelector('.nav');
      if (!nav) return;
      nav.classList.toggle('open');
      nav.style.display = nav.classList.contains('open') ? 'block' : '';
    });
  });

  const scrollTop = document.getElementById('scrollTop');
  if (scrollTop) {
    scrollTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
    window.addEventListener('scroll', () => {
      scrollTop.style.opacity = window.scrollY > 200 ? '1' : '0.25';
    });
  }

  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');
  if (modal) {
    document.querySelectorAll('.gallery-grid img, .grid img, .thumb-grid img').forEach(img => {
      img.addEventListener('click', (e) => {
        modalImg.src = e.currentTarget.src;
        modalCaption.textContent = e.currentTarget.dataset.caption || e.currentTarget.alt || '';
        modal.style.display = 'flex';
      });
    });
    modalClose.addEventListener('click', () => modal.style.display = 'none');
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const msg = document.getElementById('formMsg');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        msg.textContent = 'Please fill all required fields.';
        msg.style.color = '#ffb4a2';
        return;
      }
      msg.textContent = 'Thanks — message sent (demo). We will contact you soon.';
      msg.style.color = '#9fffcf';
      contactForm.reset();
      setTimeout(()=> msg.textContent = '', 5000);
    });
  }
});
