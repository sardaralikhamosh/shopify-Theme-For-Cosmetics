document.addEventListener('shopify:block:select', function(event) {  
  const blockSelectedIsSlide = event.target.classList.contains('slideshow_slide');
  if (!blockSelectedIsSlide) return;

  const parentSlideshowComponent = event.target.closest('slideshows-component');
  const slider = parentSlideshowComponent.querySelector('[id^="Slider-"]:not(.slick-cloned)').id;  
  const slideIndex = document.getElementById(`slideshow_slide_${event.detail.blockId}`).dataset.slickIndex;

  setTimeout(function() {

    $('#' + slider).slick('slickGoTo', slideIndex);
    document.getElementById(slider).scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  }, 300);


});


document.addEventListener('shopify:section:select', function(event) {  
  const blockSelectedIsSlide = event.target.classList.contains('slideshow_slide');
  if (!blockSelectedIsSlide) return;

  const parentSlideshowComponent = event.target.closest('slideshows-component');
  const slider = parentSlideshowComponent.querySelector('[id^="Slider-"]:not(.slick-cloned)').id;  
  const slideIndex = document.getElementById(`slideshow_slide_${event.detail.blockId}`).dataset.slickIndex;

  setTimeout(function() {

    $('#' + slider).slick('slickGoTo', slideIndex);
    document.getElementById(slider).scrollIntoView({ 
      behavior: 'smooth',
      block: 'center' 
    });
  }, 300);

});