const buttonBackTopElement = document.querySelector('.back-to-top');

const handleScroll = () => {
  if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
    buttonBackTopElement.style.display = 'flex';
  } else {
    buttonBackTopElement.style.display = 'none';
  }
};

const initBackTop = () => {
  window.addEventListener('scroll', handleScroll);

  buttonBackTopElement.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

export {initBackTop};

