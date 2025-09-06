import { debounce } from '../utils/debounce';

const BREAKPOINTS = {
  desktop: '(min-width: 920px)',
};

const initSlider = () => {
  document.querySelectorAll('.slider').forEach((slider) => {
    const slidesWrapper = slider.querySelector('.slider__wrapper');
    const pagination = slider.nextElementSibling && slider.nextElementSibling.classList.contains('slider__pagination')
      ? slider.nextElementSibling
      : slider.querySelector('.slider__pagination');
    const slides = Array.from(slidesWrapper.querySelectorAll('.slider__slide'));

    let currentIndex = 0;
    let isDragging = false;
    let preventClick = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID = 0;

    const getPositionX = (event) => event.type.includes('mouse') ? event.clientX : event.touches[0].clientX;

    const setSliderPosition = () => {
      slidesWrapper.style.transform = `translateX(${currentTranslate}px)`;
    };

    const animation = () => {
      setSliderPosition();
      if (isDragging) {
        requestAnimationFrame(animation);
      }
    };

    const touchStart = (event) => {
      isDragging = true;
      preventClick = false;
      startX = getPositionX(event);
      animationID = requestAnimationFrame(animation);
      prevTranslate = currentTranslate;
      slidesWrapper.style.transition = 'none';

      if (event.type === 'mousedown') {
        event.preventDefault();
      }

      slidesWrapper.classList.add('is-dragging');
    };

    const touchMove = (event) => {
      if (!isDragging) {
        return;
      }
      event.preventDefault();
      const clientX = getPositionX(event);

      currentTranslate = prevTranslate + clientX - startX;
      if (Math.abs(currentTranslate - prevTranslate) > 5) {
        preventClick = true;
      }
    };

    const touchEnd = () => {
      if (!isDragging) {
        return;
      }
      isDragging = false;
      cancelAnimationFrame(animationID);
      const moveBy = currentTranslate - prevTranslate;
      const threshold = slidesWrapper.offsetWidth / 4;
      if (moveBy < -threshold && currentIndex < slides.length - 1) {
        currentIndex += 1;
      } else if (moveBy > threshold && currentIndex > 0) {
        currentIndex -= 1;
      }
      moveToCurrentIndex();

      slidesWrapper.classList.remove('is-dragging');
    };

    const clickHandler = (event) => {
      if (preventClick) {
        event.preventDefault();
        preventClick = false;
      }
    };

    const mouseLeaveHandler = () => {
      if (isDragging) {
        touchEnd();
      }
    };

    function moveToCurrentIndex () {
      currentTranslate = currentIndex * -slidesWrapper.offsetWidth;
      prevTranslate = currentTranslate;
      slidesWrapper.style.transition = 'transform 0.3s ease';
      setSliderPosition();
      updatePagination();
    }

    function updatePagination() {
      if (!pagination) {
        return;
      }
      Array.from(pagination.children).forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === currentIndex);
      });
    }

    const addPaginationListeners = () => {
      if (!pagination) {
        return;
      }
      Array.from(pagination.children).forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          currentIndex = idx;
          moveToCurrentIndex();
        });
      });
    };

    const addListeners = () => {
      slidesWrapper.addEventListener('click', clickHandler, true);
      slidesWrapper.addEventListener('touchstart', touchStart, { passive: false });
      slidesWrapper.addEventListener('touchmove', touchMove, { passive: false });
      slidesWrapper.addEventListener('touchend', touchEnd);
      slidesWrapper.addEventListener('mousedown', touchStart);
      slidesWrapper.addEventListener('mousemove', touchMove);
      slidesWrapper.addEventListener('mouseup', touchEnd);
      slidesWrapper.addEventListener('mouseleave', mouseLeaveHandler);
    };

    const removeListeners = () => {
      slidesWrapper.removeEventListener('click', clickHandler, true);
      slidesWrapper.removeEventListener('touchstart', touchStart);
      slidesWrapper.removeEventListener('touchmove', touchMove);
      slidesWrapper.removeEventListener('touchend', touchEnd);
      slidesWrapper.removeEventListener('mousedown', touchStart);
      slidesWrapper.removeEventListener('mousemove', touchMove);
      slidesWrapper.removeEventListener('mouseup', touchEnd);
      slidesWrapper.removeEventListener('mouseleave', mouseLeaveHandler);
    };

    addPaginationListeners();

    moveToCurrentIndex();

    const breakpointDesktop = window.matchMedia(BREAKPOINTS.desktop);
    if (!breakpointDesktop.matches) {
      addListeners();
    }

    const handleResize = () => {
      currentTranslate = currentIndex * -slidesWrapper.offsetWidth;
      prevTranslate = currentTranslate;

      if (breakpointDesktop.matches) {
        currentIndex = 0;
        currentTranslate = 0;
        prevTranslate = 0;
        slidesWrapper.style.transition = 'none';
        removeListeners();
      } else {
        slidesWrapper.style.transition = 'transform 0.3s ease';
        addListeners();
      }

      setSliderPosition();
      updatePagination();
    };

    window.addEventListener('resize', debounce(handleResize, 200));
    breakpointDesktop.addEventListener('change', handleResize);

    slidesWrapper.querySelectorAll('img, a').forEach((el) => {
      if (el.tagName === 'IMG') {
        el.ondragstart = () => false;
        el.style.userSelect = 'none';
      } else if (el.tagName === 'A') {
        el.ondragstart = () => false;
      }
    });
  });
};

export { initSlider };
