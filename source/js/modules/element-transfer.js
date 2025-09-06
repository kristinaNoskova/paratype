const headerElement = document.querySelector('.header');
const headerTopElement = headerElement.querySelector('.header__top');
const headerBottomElement = headerElement.querySelector('.header__bottom');
const headerNavElement = headerElement.querySelector('.nav-menu__header');
const headerToolbarElement = headerElement.querySelector('.header__toolbar');
const headerToolbarBottomElement = headerElement.querySelector('.toolbar--bottom');
const headerSearchElement = headerElement.querySelector('.toolbar__item--search');
const headerThemeElement = headerElement.querySelector('.header__toggle-theme');

const MEDIA = {
  tablet: '(min-width: 920px)',
};

const manageElementsByMediaQuery = (configList) => {
  if (!configList || configList.length === 0) {
    return;
  }

  const { mediaQuery } = configList[0];
  const mql = window.matchMedia(mediaQuery);

  const handleChange = (e) => {
    configList.forEach(({
      element,
      desktopContainer,
      desktopMethod,
      desktopIndex,
      mobileContainer,
      mobileMethod,
      mobileIndex
    }) => {
      if (!element) {
        return;
      }

      const performInsert = (container, method, index) => {
        if (!container) {
          return;
        }
        switch (method) {
          case 'prepend':
            container.prepend(element);
            break;
          case 'insertAtIndex':
            if (typeof index !== 'number' || index < 0 || index > container.children.length) {
              container.appendChild(element);
            } else {
              container.insertBefore(element, container.children[index]);
            }
            break;
          case 'appendChild':
          default:
            container.appendChild(element);
        }
      };

      if (e.matches) {
        if (element.parentNode !== desktopContainer) {
          performInsert(desktopContainer, desktopMethod, desktopIndex);
        }
      } else {
        if (element.parentNode !== mobileContainer) {
          performInsert(mobileContainer, mobileMethod, mobileIndex);
        }
      }
    });
  };

  handleChange(mql);
  mql.addEventListener('change', handleChange);
};

const initRebuildMenu = () => {
  manageElementsByMediaQuery([
    {
      element: headerToolbarElement,
      desktopContainer: headerTopElement,
      desktopMethod: 'insertAtIndex',
      desktopIndex: 1,
      mobileContainer: headerBottomElement,
      mobileMethod: 'insertAtIndex',
      mobileIndex: 1,
      mediaQuery: MEDIA.tablet
    },
    {
      element: headerSearchElement,
      desktopContainer: headerToolbarBottomElement,
      desktopMethod: 'appendChild',
      mobileContainer: headerToolbarElement,
      mobileMethod: 'insertAtIndex',
      mobileIndex: 1,
      mediaQuery: MEDIA.tablet
    },
    {
      element: headerThemeElement,
      desktopContainer: headerBottomElement,
      desktopMethod: 'insertAtIndex',
      desktopIndex: 2,
      mobileContainer: headerNavElement,
      mobileMethod: 'appendChild',
      mediaQuery: MEDIA.tablet
    },
  ]);
};

export {initRebuildMenu};
