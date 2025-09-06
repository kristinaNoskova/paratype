const MEDIA_MOBILE = '(max-width: 920px)';

const isMobile = window.matchMedia(MEDIA_MOBILE);

const handleMouseEnter = (event) => {
  event.currentTarget.classList.add('is-active');
};

const handleMouseLeave = (event) => {
  event.currentTarget.classList.remove('is-active');
};

const addHoverListeners = () => {
  const itemAnimate = document.querySelectorAll('.accent-link');
  itemAnimate.forEach((link) => {
    link.addEventListener('mouseenter', handleMouseEnter);
    link.addEventListener('mouseleave', handleMouseLeave);
  });
};

const removeHoverListeners = () => {
  const itemAnimate = document.querySelectorAll('.accent-link');
  itemAnimate.forEach((link) => {
    link.removeEventListener('mouseenter', handleMouseEnter);
    link.removeEventListener('mouseleave', handleMouseLeave);
  });
};

const handleMediaChange = () => {
  if(isMobile.matches) {
    removeHoverListeners();
  } else {
    addHoverListeners();
  }
};

isMobile.addEventListener('change', handleMediaChange);

export {handleMediaChange, addHoverListeners};
