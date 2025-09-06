const MEDIA_MOBILE = '(max-width: 920px)';
const promoBlockElements = document.querySelectorAll('.promo-image-block');

const isMobile = window.matchMedia(MEDIA_MOBILE);

const desktopDefaultIndex = 0;
const mobileDefaultIndex = 2;

const setStateButton = () => {
  promoBlockElements.forEach((container) => {
    const contentElement = container.querySelector('.promo-info__content');
    const buttonElement = container.querySelector('.promo-image-block__btn');

    if (contentElement.classList.contains('is-visible')) {
      buttonElement.classList.add('is-open');
    }
  });
};

const mobileClickHandler = function(event) {
  event.preventDefault();
  const contentElement = this.closest('.promo-image-block').querySelector('.promo-info__content');
  const isOpen = contentElement.classList.contains('is-visible');
  const buttonElement = this.closest('.promo-image-block').querySelector('.promo-image-block__btn');

  if (isOpen) {
    contentElement.style.maxHeight = '0px';
    contentElement.classList.remove('is-visible');
    buttonElement.classList.remove('is-open');
  } else {
    contentElement.style.maxHeight = '450px';
    contentElement.classList.add('is-visible');
    buttonElement.classList.add('is-open');
  }
};

const desktopEnterHandler = function() {
  const contentElement = this.closest('.promo-image-block').querySelector('.promo-info__content');
  contentElement.style.maxHeight = '450px';
  contentElement.classList.add('is-visible');
};

const desktopLeaveHandler = function() {
  const container = this.closest('.promo-image-block');
  const index = Array.from(promoBlockElements).indexOf(container);
  const contentElement = container.querySelector('.promo-info__content');
  if (index !== desktopDefaultIndex) {
    contentElement.style.maxHeight = '0px';
    contentElement.classList.remove('is-visible');
  }
};

const removeAllListeners = () => {
  promoBlockElements.forEach((container) => {
    const buttonElement = container.querySelector('.promo-image-block__btn');
    const hoverTarget = container.querySelector('.promo-info__header');

    if (buttonElement) {
      buttonElement.removeEventListener('click', mobileClickHandler);
    }
    if (hoverTarget) {
      hoverTarget.removeEventListener('mouseenter', desktopEnterHandler);
      hoverTarget.removeEventListener('mouseleave', desktopLeaveHandler);
      hoverTarget.removeEventListener('focus', desktopEnterHandler);
      hoverTarget.removeEventListener('blur', desktopLeaveHandler);
    }
  });
};

const resetContent = (defaultIndex) => {
  promoBlockElements.forEach((container, index) => {
    const contentElement = container.querySelector('.promo-info__content');
    const buttonElement = container.querySelector('.promo-image-block__btn');

    if (contentElement) {
      if (index === defaultIndex) {
        contentElement.style.maxHeight = '450px';
        contentElement.classList.add('is-visible');
        buttonElement.classList.add('is-open');
      } else {
        contentElement.style.maxHeight = '0px';
        contentElement.classList.remove('is-visible');
        buttonElement.classList.remove('is-open');
      }
    }
  });
};

const setupMobile = () => {
  promoBlockElements.forEach((container) => {
    const buttonElement = container.querySelector('.promo-image-block__btn');
    if (buttonElement) {
      buttonElement.addEventListener('click', mobileClickHandler);
    }
  });
};

const setupDesktop = () => {
  promoBlockElements.forEach((container) => {
    const hoverTarget = container.querySelector('.promo-info__header');
    if (hoverTarget) {
      hoverTarget.addEventListener('mouseenter', desktopEnterHandler);
      hoverTarget.addEventListener('mouseleave', desktopLeaveHandler);
      hoverTarget.addEventListener('focus', desktopEnterHandler);
      hoverTarget.addEventListener('blur', desktopLeaveHandler);
    }
  });
};

const initCardVisible = () => {
  removeAllListeners();

  if (isMobile.matches) {
    resetContent(mobileDefaultIndex);
    setupMobile();
  } else {
    resetContent(desktopDefaultIndex);
    setupDesktop();
  }
};

initCardVisible();
setStateButton();
isMobile.addEventListener('change', initCardVisible);

export { initCardVisible };
