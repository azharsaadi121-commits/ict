// 1. Mobile menu: show or hide the nav list when the button is clicked
const menuBtn = document.getElementById('menuBtn');
const navList = document.getElementById('navList');

if (menuBtn && navList) {
  menuBtn.addEventListener('click', function () {
    const isOpen = navList.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

// 2. Open or closed badge (home page): reads today's row from the hours table
const statusBadge = document.getElementById('openStatus');
const hoursRows = document.querySelectorAll('#hoursTable tbody tr');

if (statusBadge && hoursRows.length > 0) {
  const now = new Date();
  const today = now.getDay();   // 0 = Sunday ... 6 = Saturday
  const hour = now.getHours();

  hoursRows.forEach(function (row) {
    if (Number(row.dataset.day) === today) {
      row.classList.add('today');
      const opens = Number(row.dataset.open);
      const closes = Number(row.dataset.close);
      if (hour >= opens && hour < closes) {
        statusBadge.textContent = 'مفتوحة الآن';
        statusBadge.classList.add('is-open');
      } else {
        statusBadge.textContent = 'مغلقة الآن';
      }
    }
  });
}

// 3. Contact form validation: runs before the message is accepted
const form = document.getElementById('contactForm');

if (form) {
  const rules = [
    { id: 'name', message: 'اكتب اسمك.' },
    { id: 'email', message: 'اكتب بريداً إلكترونياً صحيحاً.' },
    { id: 'subject', message: 'اكتب موضوع الرسالة.' },
    { id: 'message', message: 'اكتب رسالتك.' }
  ];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', function (event) {
    event.preventDefault();   // stop the page from reloading
    let allValid = true;

    rules.forEach(function (rule) {
      const input = document.getElementById(rule.id);
      const error = document.getElementById(rule.id + 'Error');
      const value = input.value.trim();
      let valid = value !== '';

      if (rule.id === 'email' && valid) {
        valid = emailPattern.test(value);
      }

      input.parentElement.classList.toggle('has-error', !valid);
      error.textContent = valid ? '' : rule.message;
      if (!valid) { allValid = false; }
    });

    const ok = document.getElementById('formOk');
    ok.classList.toggle('show', allValid);
    if (allValid) { form.reset(); }
  });
}
