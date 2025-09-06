const headerElement = document.querySelector('.header');
const navElement = headerElement.querySelector('.nav-menu');
const toggleMenuElement = headerElement.querySelector('.toolbar__item--toggle-menu');


const initMobileMenu = () => {
  toggleMenuElement.addEventListener('click', () => {
    navElement.classList.toggle('is-open');
    toggleMenuElement.classList.toggle('is-open');
  });

  navElement.addEventListener('click', (event) => {
    if (event.target.closest('.nav-menu__link')) {
      navElement.classList.remove('is-open');
      toggleMenuElement.classList.remove('is-open');
    }
  });
};
export {initMobileMenu};
