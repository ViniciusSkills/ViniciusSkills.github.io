const contactForm = document.querySelector('#email-form');
const contactEndpoint = contactForm.dataset.formEndpoint;
const submitButton = contactForm.querySelector('button[type="submit"], input[type="submit"]');
const formStatus = document.querySelector('#form-status');

if (/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(contactEndpoint)) {
    contactForm.action = contactEndpoint;
    submitButton.disabled = false;
    formStatus.hidden = true;
}

contactForm.addEventListener('submit', (event) => {
    if (submitButton.disabled) event.preventDefault();
});
