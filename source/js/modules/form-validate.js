const sectionFormElement = document.querySelector('.form-subscribe');
const formElement = sectionFormElement.querySelector('form');
const inputEmail = formElement.querySelector('#email');

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const MESSAGE = {
  emptyMessage: 'Заполните поле',
  invalidMessageEmail: 'Введите корректный e-mail, например user@example.com’',
};

const validateInput = (input, regex, emptyMessage, invalidMessage) => {
  const value = input.value.trim();

  input.setCustomValidity('');
  input.parentElement.classList.remove('is-error');

  if (!value) {
    input.setCustomValidity(emptyMessage);
    input.parentElement.classList.add('is-error');
    return false;
  }

  if (!regex.test(value)) {
    input.setCustomValidity(invalidMessage);
    input.parentElement.classList.add('is-error');
    return false;
  }

  return true;
};

inputEmail.addEventListener('input', () => {
  inputEmail.setCustomValidity(' ');
  inputEmail.parentElement.classList.remove('is-error');
  inputEmail.blur();
  inputEmail.focus();
});

const submitForm = (evt) => {
  evt.preventDefault();

  const isEmailValid = validateInput(
    inputEmail,
    emailRegex,
    MESSAGE.emptyMessage,
    MESSAGE.invalidMessageEmail
  );

  if (!isEmailValid) {
    inputEmail.reportValidity();
    return;
  }

  formElement.submit();
  formElement.reset();
};

const initFormSubmit = () => {
  formElement.addEventListener('submit', submitForm);
};

export {initFormSubmit};
