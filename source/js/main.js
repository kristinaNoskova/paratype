import {initRebuildMenu} from './modules/element-transfer';
import {initMobileMenu} from './modules/mobile-menu';
import {initDropdowns} from'./modules/dropdown';
import {initPromoImageBlocks} from'./modules/promo-image';
import {initCardVisible} from './modules/promo-card-visible';
import {initSlider} from './modules/init-sliders';
import {initFormSubmit} from './modules/form-validate';
import {handleMediaChange} from './modules/menu-hover-animate';
import {initBackTop} from './modules/back-to-top';

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRebuildMenu();
  initDropdowns();
  initPromoImageBlocks();
  initCardVisible();
  initSlider();
  initFormSubmit();
  handleMediaChange();
  initBackTop();
});
