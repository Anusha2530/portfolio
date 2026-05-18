function toggleMenu() {
  const nav = document.querySelector('.nav-links');

  nav.style.display =
  nav.style.display === 'flex'
  ? 'none'
  : 'flex';

  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.top = '64px';
  nav.style.right = '5%';
  nav.style.background = '#1a1a2e';
  nav.style.padding = '1rem 1.5rem';
  nav.style.borderRadius = '10px';
  nav.style.border =
  '1px solid rgba(255,255,255,0.1)';
}

document.getElementById("contact-form")
.addEventListener("submit", function(e){

  e.preventDefault();

  const name =
  document.querySelector(
  'input[name="user_name"]'
  ).value;

  const email =
  document.querySelector(
  'input[name="user_email"]'
  ).value;

  const message =
  document.querySelector(
  'textarea[name="message"]'
  ).value;

  const phoneNumber = "919963809750";

  const text =
  `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

  const whatsappURL =
  `https://wa.me/${phoneNumber}?text=${text}`;

  window.open(whatsappURL, "_blank");

});