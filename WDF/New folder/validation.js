function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

const form = document.querySelector('form');
const fields = ['fname', 'lname', 'email', 'pass0', 'pass1'].map(id => document.getElementById(id));
const [firstName, lastName, email, password, confirmPassword] = fields;
const errors = fields.map(field => {
    const div = document.createElement('div');
    div.className = 'error-message';
    field.parentNode.insertBefore(div, field.nextSibling);
    return div;
});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let valid = true;

    errors.forEach(err => err.textContent = '');
    fields.forEach(field => field.classList.remove('invalid'));

    if (firstName.value.trim() === '') {
        errors[0].textContent = 'First name cannot be empty.';
        firstName.classList.add('invalid');
        valid = false;
    }

    if (lastName.value.trim() === '') {
        errors[1].textContent = 'Last name cannot be empty.';
        lastName.classList.add('invalid');
        valid = false;
    }

    if (!isValidEmail(email.value.trim())) {
        errors[2].textContent = 'Please enter a valid email address.';
        email.classList.add('invalid');
        valid = false;
    }

    if (password.value.length < 8) {
        errors[3].textContent = 'Password must be at least 8 characters.';
        password.classList.add('invalid');
        valid = false;
    }

    if (confirmPassword.value !== password.value) {
        errors[4].textContent = 'Passwords do not match.';
        confirmPassword.classList.add('invalid');
        valid = false;
    }

    if (valid) {
        alert('Form submitted successfully!');
        // form.submit();
    }
});