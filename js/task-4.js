const getLoginFormData = (elements) => {
  const email = elements.email.value.trim();
  const password = elements.password.value.trim();

  return { email, password };
};

const hasEmptyLoginFormFields = ({ email, password }) => !email || !password;

function initLoginForm(documentRef = document) {
  const loginForm = documentRef.querySelector('.login-form');

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = getLoginFormData(event.currentTarget.elements);

    if (hasEmptyLoginFormFields(formData)) {
      alert('All form fields must be filled in');
      return;
    }

    console.log(formData);
    event.currentTarget.reset();
  });
}

if (typeof document !== 'undefined') {
  initLoginForm();
}

export { getLoginFormData, hasEmptyLoginFormFields, initLoginForm };
