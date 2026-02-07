// Function to show a page
function showPage(id){
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Event listeners for navbar & buttons
document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const page = el.getAttribute('data-page');
    showPage(page);
  });
});

// Apply form validation & submit
document.getElementById('applyForm').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.querySelector('#applyForm input[placeholder="Full Name"]').value.trim();
  const email = document.querySelector('#applyForm input[type="email"]').value.trim();
  const passport = document.querySelector('#applyForm input[placeholder="Passport Number"]').value.trim().toUpperCase();
  const country = document.querySelector('#applyForm input[placeholder="Destination Country"]').value.trim();

  const passportPattern = /^[A-Z0-9]{7,9}$/;
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  const namePattern = /^[A-Za-z\s]+$/;

  if (!namePattern.test(name)) {
    alert('Fadlan magacaaga kaliya xarfo iyo spaces ku qor, numbers iyo calaamado waa la diidayaa.');
    return;
  }
  if(!emailPattern.test(email)){
    alert('Fadlan email sax ah gali.');
    return;
  }
  if(!passportPattern.test(passport)){
    alert('Invalid Passport Number (7-9 letters/numbers)');
    return;
  }
  if(country === ''){
    alert('Fadlan magaca dalka meesha aad u socoto geli.');
    return;
  }

  alert('Application submitted successfully!');
  showPage('home');
});

// Contact form validation & submit
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();

  const nameInput = document.querySelector('#contactForm input[placeholder="Your Name"]');
  const emailInput = document.querySelector('#contactForm input[type="email"]');
  const messageInput = document.querySelector('#contactForm textarea');

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  const namePattern = /^[A-Za-z\s]+$/;

  if (!namePattern.test(name)) {
    alert('Fadlan xarfo kaliya isticmaal.');
    nameInput.focus();
    return;
  }
  if (!emailPattern.test(email)) {
    alert('Fadlan email sax ah geli.');
    emailInput.focus();
    return;
  }
  if (message === '') {
    alert('Fadlan fariinta geli.');
    messageInput.focus();
    return;
  }

  alert('Foomka si guul leh ayaa loo gudbiyey!');
});
