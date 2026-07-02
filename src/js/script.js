const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const remindersList = document.querySelector('#remindersList');
const addMockReminderButton = document.querySelector('#addMockReminder');
const contactForm = document.querySelector('.contact-form');

const reminders = [
  {
    time: '08:00',
    title: 'Vitamin D',
    note: 'כמוסה אחת אחרי ארוחת בוקר',
    status: 'בוצע'
  },
  {
    time: '14:00',
    title: 'Aspirin',
    note: 'טבליה אחת עם מים',
    status: 'ממתין'
  },
  {
    time: '20:00',
    title: 'Metformin',
    note: 'טבליה אחת אחרי ארוחת ערב',
    status: 'סיכון בינוני'
  }
];

const mockReminders = [
  {
    time: '22:30',
    title: 'Omega 3',
    note: 'כמוסה אחת לפני השינה',
    status: 'חדש'
  },
  {
    time: '18:00',
    title: 'Iron',
    note: 'לא לקחת יחד עם מוצרי חלב',
    status: 'ממתין'
  },
  {
    time: '12:30',
    title: 'Antibiotic',
    note: 'לפי הוראות רופא בלבד',
    status: 'חשוב'
  }
];

function renderReminders() {
  remindersList.innerHTML = reminders
    .map((reminder) => `
      <article class="reminder">
        <div class="reminder-time">${reminder.time}</div>
        <div>
          <div class="reminder-title">${reminder.title}</div>
          <div class="reminder-note">${reminder.note}</div>
        </div>
        <span class="status-pill">${reminder.status}</span>
      </article>
    `)
    .join('');
}

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

addMockReminderButton.addEventListener('click', () => {
  const nextReminder = mockReminders[reminders.length % mockReminders.length];
  reminders.push(nextReminder);
  renderReminders();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('הטופס נקלט בהצלחה. בשלב הבא הוא יחובר לשרת ולמסד נתונים.');
  contactForm.reset();
});

renderReminders();
