const initPromoImageBlocks = () => {
  document.querySelectorAll('.promo-image-block').forEach((block) => {
    const indicators = block.querySelectorAll('.promo-image-block__indicator');

    indicators.forEach((indicator, idx) => {
      indicator.addEventListener('mouseenter', () => {
        activate(idx, block);
      });
      indicator.addEventListener('click', () => {
        activate(idx, block);
      });
    });

    function activate(idx, container) {
      const imgs = container.querySelectorAll('.promo-image-block__item');
      const inds = container.querySelectorAll('.promo-image-block__indicator');
      imgs.forEach((img, i) => {
        img.classList.toggle('is-active', i === idx);
      });
      inds.forEach((ind, i) => {
        ind.classList.toggle('is-active', i === idx);
      });
    }
  });
};

export {initPromoImageBlocks};
