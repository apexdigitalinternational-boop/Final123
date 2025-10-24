// page init
document.addEventListener('DOMContentLoaded', function() {
	"use strict";

	initTabs();
	initIsoTop();
	initbackTop();
	initLightbox();
	initGoogleMap();
	initNavOpener();
	initPreLoader();
	//initCountDown();
	initSlickSlider();
	initStickyHeader();
	initCustomScroll();
	// WOW.js would need to be included separately
	// new WOW().init();
});

window.addEventListener('load', function() {
	"use strict";

	initPreLoader();
});

// PreLoader init
/*function initCountDown() {
	// Countdown functionality would need a separate library or custom implementation
}*/

// PreLoader init
function initPreLoader() {
	const preLoader = document.getElementById('pre-loader');
	if (preLoader) {
		setTimeout(() => {
			preLoader.style.opacity = '0';
			setTimeout(() => {
				preLoader.style.display = 'none';
			}, 300);
		}, 1200);
	}
}

// NavOpener init
function initNavOpener() {
	const sideClose = document.querySelectorAll('.side-close, .side-opener, .mt-side-over');
	sideClose.forEach(element => {
		element.addEventListener('click', function(e) {
			e.preventDefault();
			document.body.classList.toggle('side-col-active');
			const sideOpener = document.querySelector('.side-opener');
			const mtSideOver = document.querySelector('.mt-side-over');
			if (sideOpener) sideOpener.classList.toggle('active');
			if (mtSideOver) mtSideOver.classList.toggle('active');
			return false;
		});
	});

	const mobileToggle = document.querySelector('.mobile-toggle');
	if (mobileToggle) {
		mobileToggle.addEventListener('click', function(e) {
			e.preventDefault();
			document.body.classList.toggle('mobile-active');
			this.classList.toggle('active');
			return false;
		});
	}

	const cartOpeners = document.querySelectorAll('.cart-opener, .mt-mdropover');
	cartOpeners.forEach(element => {
		element.addEventListener('click', function(e) {
			e.preventDefault();
			this.parentElement.classList.toggle('open');
			return false;
		});
	});

	const searchToggles = document.querySelectorAll('.search-close, .icon-magnifier, .fa-search');
	searchToggles.forEach(element => {
		element.addEventListener('click', function(e) {
			e.preventDefault();
			document.body.classList.toggle('search-active');
			return false;
		});
	});

	const dropLinks = document.querySelectorAll('.drop-link, #nav > ul > li.drop > a');
	dropLinks.forEach(element => {
		element.addEventListener('click', function(e) {
			e.preventDefault();
			const nextElement = this.nextElementSibling;
			if (nextElement) {
				nextElement.classList.toggle('open');
			}
			return false;
		});
	});

	const mtSubopeners = document.querySelectorAll('.mt-subopener');
	mtSubopeners.forEach(element => {
		element.addEventListener('click', function(e) {
			e.preventDefault();
			const targetElement = this.parentElement.nextElementSibling;
			if (targetElement) {
				targetElement.classList.toggle('open');
			}
			return false;
		});
	});
}

// Custom Vanilla JS Slider Implementation
class VanillaSlider {
	constructor(element, options = {}) {
		this.element = element;
		this.options = {
			dots: false,
			arrows: true,
			infinite: false,
			adaptiveHeight: false,
			autoplay: false,
			slidesToShow: 1,
			slidesToScroll: 1,
			centerMode: false,
			centerPadding: '0',
			fade: false,
			asNavFor: null,
			focusOnSelect: false,
			responsive: [],
			...options
		};
		
		this.currentSlide = 0;
		this.slides = [];
		this.totalSlides = 0;
		this.slidesToShow = this.options.slidesToShow;
		this.autoplayInterval = null;
		
		this.init();
	}

	init() {
		this.setupSlider();
		this.createControls();
		this.bindEvents();
		this.updateResponsive();
		this.goToSlide(0);
		
		if (this.options.autoplay) {
			this.startAutoplay();
		}
	}

	setupSlider() {
		// Wrap slides in container if not already wrapped
		const slides = Array.from(this.element.children);
		this.slides = slides;
		this.totalSlides = slides.length;

		// Create slider track
		const track = document.createElement('div');
		track.className = 'slider-track';
		
		// Move slides to track
		slides.forEach(slide => {
			slide.className += ' slider-slide';
			track.appendChild(slide);
		});

		this.element.innerHTML = '';
		this.element.appendChild(track);
		this.track = track;

		// Add slider classes
		this.element.classList.add('vanilla-slider');
		
		if (this.options.centerMode) {
			this.element.classList.add('center-mode');
		}
	}

	createControls() {
		// Create dots
		if (this.options.dots) {
			const dotsContainer = document.createElement('div');
			dotsContainer.className = 'slider-dots';
			
			const totalDots = Math.ceil(this.totalSlides / this.slidesToShow);
			for (let i = 0; i < totalDots; i++) {
				const dot = document.createElement('button');
				dot.className = 'slider-dot';
				dot.setAttribute('data-slide', i);
				dotsContainer.appendChild(dot);
			}
			
			this.element.appendChild(dotsContainer);
			this.dotsContainer = dotsContainer;
		}

		// Create arrows
		if (this.options.arrows) {
			const prevArrow = document.createElement('button');
			prevArrow.className = 'slider-arrow slider-prev';
			prevArrow.innerHTML = '❮';
			
			const nextArrow = document.createElement('button');
			nextArrow.className = 'slider-arrow slider-next';
			nextArrow.innerHTML = '❯';
			
			this.element.appendChild(prevArrow);
			this.element.appendChild(nextArrow);
			
			this.prevArrow = prevArrow;
			this.nextArrow = nextArrow;
		}
	}

	bindEvents() {
		if (this.options.arrows) {
			this.prevArrow.addEventListener('click', () => this.prevSlide());
			this.nextArrow.addEventListener('click', () => this.nextSlide());
		}

		if (this.options.dots) {
			this.dotsContainer.addEventListener('click', (e) => {
				if (e.target.classList.contains('slider-dot')) {
					const slideIndex = parseInt(e.target.getAttribute('data-slide'));
					this.goToSlide(slideIndex);
				}
			});
		}

		// Responsive handling
		window.addEventListener('resize', () => this.updateResponsive());

		// Touch events for mobile
		let startX = 0;
		let endX = 0;

		this.element.addEventListener('touchstart', (e) => {
			startX = e.touches[0].clientX;
		});

		this.element.addEventListener('touchend', (e) => {
			endX = e.changedTouches[0].clientX;
			if (startX - endX > 50) {
				this.nextSlide();
			} else if (endX - startX > 50) {
				this.prevSlide();
			}
		});

		// Focus on select for navigation sliders
		if (this.options.focusOnSelect) {
			this.slides.forEach((slide, index) => {
				slide.addEventListener('click', () => {
					if (this.options.asNavFor) {
						const mainSlider = document.querySelector(this.options.asNavFor);
						if (mainSlider && mainSlider.vanillaSlider) {
							mainSlider.vanillaSlider.goToSlide(index);
						}
					}
				});
			});
		}
	}

	updateResponsive() {
		const windowWidth = window.innerWidth;
		let newSlidesToShow = this.options.slidesToShow;

		// Check responsive breakpoints
		if (this.options.responsive) {
			for (const breakpoint of this.options.responsive) {
				if (windowWidth <= breakpoint.breakpoint) {
					newSlidesToShow = breakpoint.settings.slidesToShow || newSlidesToShow;
					break;
				}
			}
		}

		if (newSlidesToShow !== this.slidesToShow) {
			this.slidesToShow = newSlidesToShow;
			this.updateSliderLayout();
		}
	}

	updateSliderLayout() {
		const slideWidth = this.options.centerMode ? 
			`calc((100% - ${this.options.centerPadding} * 2) / ${this.slidesToShow})` :
			`${100 / this.slidesToShow}%`;

		this.slides.forEach(slide => {
			slide.style.width = slideWidth;
			slide.style.display = 'inline-block';
			slide.style.verticalAlign = 'top';
		});

		// Update track width
		this.track.style.width = `${(this.totalSlides / this.slidesToShow) * 100}%`;
		this.track.style.display = 'flex';
		this.track.style.transition = 'transform 0.3s ease';

		if (this.options.centerMode) {
			this.element.style.padding = `0 ${this.options.centerPadding}`;
		}
	}

	goToSlide(slideIndex) {
		if (slideIndex < 0) {
			slideIndex = this.options.infinite ? Math.ceil(this.totalSlides / this.slidesToShow) - 1 : 0;
		} else if (slideIndex >= Math.ceil(this.totalSlides / this.slidesToShow)) {
			slideIndex = this.options.infinite ? 0 : Math.ceil(this.totalSlides / this.slidesToShow) - 1;
		}

		this.currentSlide = slideIndex;

		// Calculate transform
		let translateX;
		if (this.options.centerMode) {
			translateX = -slideIndex * (100 / Math.ceil(this.totalSlides / this.slidesToShow));
		} else {
			translateX = -slideIndex * (100 / Math.ceil(this.totalSlides / this.slidesToShow));
		}

		if (this.options.fade && this.slidesToShow === 1) {
			// Fade effect
			this.slides.forEach((slide, index) => {
				slide.style.opacity = index === slideIndex ? '1' : '0';
				slide.style.transition = 'opacity 0.3s ease';
			});
		} else {
			// Slide effect
			this.track.style.transform = `translateX(${translateX}%)`;
		}

		// Update dots
		if (this.options.dots) {
			const dots = this.dotsContainer.querySelectorAll('.slider-dot');
			dots.forEach((dot, index) => {
				dot.classList.toggle('active', index === slideIndex);
			});
		}

		// Update arrows
		if (this.options.arrows && !this.options.infinite) {
			this.prevArrow.disabled = slideIndex === 0;
			this.nextArrow.disabled = slideIndex >= Math.ceil(this.totalSlides / this.slidesToShow) - 1;
		}

		// Sync with navigation slider
		if (this.options.asNavFor) {
			const navSlider = document.querySelector(this.options.asNavFor);
			if (navSlider && navSlider.vanillaSlider) {
				navSlider.vanillaSlider.goToSlide(slideIndex);
			}
		}

		// Adaptive height
		if (this.options.adaptiveHeight) {
			const currentSlideElement = this.slides[slideIndex * this.slidesToShow];
			if (currentSlideElement) {
				this.element.style.height = currentSlideElement.offsetHeight + 'px';
			}
		}
	}

	nextSlide() {
		this.goToSlide(this.currentSlide + 1);
	}

	prevSlide() {
		this.goToSlide(this.currentSlide - 1);
	}

	startAutoplay() {
		if (this.autoplayInterval) {
			clearInterval(this.autoplayInterval);
		}
		this.autoplayInterval = setInterval(() => this.nextSlide(), 3000);
	}

	stopAutoplay() {
		if (this.autoplayInterval) {
			clearInterval(this.autoplayInterval);
			this.autoplayInterval = null;
		}
	}

	destroy() {
		this.stopAutoplay();
		// Remove event listeners and restore original structure
		this.element.classList.remove('vanilla-slider', 'center-mode');
		// Restore original HTML structure
		const slides = Array.from(this.track.children);
		this.element.innerHTML = '';
		slides.forEach(slide => {
			slide.className = slide.className.replace('slider-slide', '').trim();
			slide.style = '';
			this.element.appendChild(slide);
		});
	}
}

// SlickSlider init with custom implementation
function initSlickSlider() {
	// Add necessary CSS styles
	const sliderCSS = `
		<style>
		.vanilla-slider {
			position: relative;
			overflow: hidden;
		}
		.slider-track {
			display: flex;
			transition: transform 0.3s ease;
		}
		.slider-slide {
			flex-shrink: 0;
			box-sizing: border-box;
		}
		.slider-dots {
			text-align: center;
			padding: 20px 0;
		}
		.slider-dot {
			width: 10px;
			height: 10px;
			border-radius: 50%;
			border: none;
			background: #ccc;
			margin: 0 5px;
			cursor: pointer;
			transition: background 0.3s;
		}
		.slider-dot.active,
		.slider-dot:hover {
			background: #333;
		}
		.slider-arrow {
			position: absolute;
			top: 50%;
			transform: translateY(-50%);
			background: rgba(0,0,0,0.5);
			color: white;
			border: none;
			padding: 10px 15px;
			cursor: pointer;
			font-size: 18px;
			z-index: 10;
			transition: background 0.3s;
		}
		.slider-arrow:hover {
			background: rgba(0,0,0,0.7);
		}
		.slider-arrow:disabled {
			opacity: 0.5;
			cursor: not-allowed;
		}
		.slider-prev {
			left: 10px;
		}
		.slider-next {
			right: 10px;
		}
		.center-mode .slider-track {
			justify-content: center;
		}
		</style>
	`;
	
	if (!document.querySelector('#slider-styles')) {
		const styleElement = document.createElement('div');
		styleElement.id = 'slider-styles';
		styleElement.innerHTML = sliderCSS;
		document.head.appendChild(styleElement.querySelector('style'));
	}

	// Banner slider
	const bannerSlider = document.querySelector('.banner-slider');
	if (bannerSlider) {
		bannerSlider.vanillaSlider = new VanillaSlider(bannerSlider, {
			dots: true,
			arrows: false,
			infinite: true,
			adaptiveHeight: true
		});
	}

	// Tabs slider
	const tabsSlider = document.querySelector('.tabs-slider');
	if (tabsSlider) {
		tabsSlider.vanillaSlider = new VanillaSlider(tabsSlider, {
			slidesToShow: 5,
			slidesToScroll: 1,
			responsive: [
				{
				  breakpoint: 1200,
				  settings: {
				    slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 1024,
				  settings: {
				    slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 599,
				  settings: {
				    slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 479,
				  settings: {
				    slidesToShow: 1,
				  }
				}
			]
		});
	}

	// Tabs slider large
	const tabsSliderLg = document.querySelector('.tabs-sliderlg');
	if (tabsSliderLg) {
		tabsSliderLg.vanillaSlider = new VanillaSlider(tabsSliderLg, {
			slidesToShow: 4,
			slidesToScroll: 1,
			responsive: [
				{
				  breakpoint: 1024,
				  settings: {
				    slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 599,
				  settings: {
				    slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 479,
				  settings: {
				    slidesToShow: 1,
				  }
				}
			]
		});
	}

	// Bestseller slider
	const bestsellerSlider = document.querySelector('.bestseller-slider');
	if (bestsellerSlider) {
		bestsellerSlider.vanillaSlider = new VanillaSlider(bestsellerSlider, {
			slidesToShow: 4,
			slidesToScroll: 1,
			responsive: [
				{
				  breakpoint: 1024,
				  settings: {
				    slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 767,
				  settings: {
				    slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 479,
				  settings: {
				    slidesToShow: 1,
				  }
				}
			]
		});
	}

	// Partner slider
	const partnerSlider = document.querySelector('.patner-slider');
	if (partnerSlider) {
		partnerSlider.vanillaSlider = new VanillaSlider(partnerSlider, {
			autoplay: true,
			slidesToShow: 6,
			slidesToScroll: 1,
			adaptiveHeight: true,
			responsive: [
				{
				  breakpoint: 1024,
				  settings: {
				    slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 991,
				  settings: {
				    slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 479,
				  settings: {
				    slidesToShow: 1,
				  }
				}
			]
		});
	}

	// Work slider
	const workSlider = document.querySelector('.work-slider');
	if (workSlider) {
		workSlider.vanillaSlider = new VanillaSlider(workSlider, {
			dots: true,
			arrows: true,
			slidesToShow: 1,
			centerMode: true,
			centerPadding: '18%',
			responsive: [
				{
					breakpoint: 1840,
					settings: {
						arrows: false,
						centerMode: true,
						centerPadding: '10%',
						slidesToShow: 1
					}
				},
				{
					breakpoint: 1380,
					settings: {
						arrows: false,
						centerMode: true,
						centerPadding: '5%',
						slidesToShow: 1
					}
				},
				{
					breakpoint: 768,
					settings: {
						arrows: false,
						centerMode: true,
						centerPadding: '20%',
						slidesToShow: 1
					}
				},
				{
					breakpoint: 480,
					settings: {
						dots: false,
						arrows: false,
						centerMode: true,
						centerPadding: '20%',
						slidesToShow: 1
					}
				}
			]
		});
	}

	// Center slider 1
	const centerSlider1 = document.querySelector('.centerslider-1');
	if (centerSlider1) {
		centerSlider1.vanillaSlider = new VanillaSlider(centerSlider1, {
			dots: true,
			arrows: false,
			infinite: true,
			slidesToShow: 1,
			centerMode: true,
			slidesToScroll: 1,
			adaptiveHeight: true,
			centerPadding: '18.5%',
			responsive: [
				{
					breakpoint: 1200,
					settings: {
						centerPadding: '4%',
					}
				}
			]
		});
	}

	// Product slider with navigation
	const productSlider = document.querySelector('.product-slider');
	const paggSlider = document.querySelector('.pagg-slider');
	
	if (productSlider) {
		productSlider.vanillaSlider = new VanillaSlider(productSlider, {
			slidesToShow: 1,
			slidesToScroll: 1,
			arrows: false,
			fade: true,
			centerPadding: '0',
			asNavFor: '.pagg-slider'
		});
	}
	
	if (paggSlider) {
		paggSlider.vanillaSlider = new VanillaSlider(paggSlider, {
			slidesToShow: 4,
			slidesToScroll: 1,
			centerPadding: '0',
			asNavFor: '.product-slider',
			focusOnSelect: true,
			responsive: [
				{
				  breakpoint: 1024,
				  settings: {
				    slidesToShow: 3,
				  }
				}
			]
		});
	}
}

// Lightbox init - Note: This would require Fancybox library or alternative
function initLightbox() {
	const lightboxElements = document.querySelectorAll('a.lightbox, a[rel*="lightbox"]');
	
	// For modern implementation, you might want to use a native lightbox solution
	// or implement a custom modal system
	if (typeof $ !== 'undefined' && $.fancybox) {
		// Keep jQuery implementation for Fancybox compatibility
		$('a.lightbox, a[rel*="lightbox"]').fancybox({
			helpers: {
				overlay: {
					css: {
						background: 'rgba(0, 0, 0, 0.65)'
					}
				}
			},
			afterLoad: function(current, previous) {
				if(current.href.indexOf('#') === 0) {
					const closeBtn = document.querySelector(current.href + ' a.close');
					if (closeBtn) {
						closeBtn.addEventListener('click', function(e) {
							e.preventDefault();
							$.fancybox.close();
						});
					}
				}
			},
			padding: 0
		});
	}

	const newsletterLink = document.getElementById('newsletter-hiddenlink');
	if (newsletterLink && typeof $ !== 'undefined' && $.fancybox) {
		$(newsletterLink).fancybox().trigger('click');
	}
}

// Back to top init
function initbackTop() {
	const backToTop = document.getElementById('back-top');
	if (!backToTop) return;

	window.addEventListener('scroll', function() {
		if (window.scrollY > 100) {
			backToTop.classList.add('active');
		} else {
			backToTop.classList.remove('active');
		}
	});

	backToTop.addEventListener('click', function(e) {
		e.preventDefault();
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	});
}

// IsoTop init - Note: This would require Isotope library or custom implementation
function initIsoTop() {
	const isotopeHolder = document.querySelector('#product-masonry .masonry-list');
	
	if (isotopeHolder && typeof Isotope !== 'undefined') {
		// Initialize Isotope
		const iso = new Isotope(isotopeHolder, {
			transitionDuration: '0.75s'
		});

		setTimeout(function() {
			iso.layout();
		}, 100);

		// Filter functionality
		const filterLinks = document.querySelectorAll('#product-filter a');
		filterLinks.forEach(link => {
			link.addEventListener('click', function(e) {
				e.preventDefault();
				
				// Remove active class from all filter items
				document.querySelectorAll('#product-filter li').forEach(li => {
					li.classList.remove('active');
				});
				
				// Add active class to current item
				this.parentElement.classList.add('active');
				
				const selector = this.getAttribute('data-filter');
				iso.arrange({ filter: selector });
			});
		});

		// Shuffle functionality
		const shuffleBtn = document.getElementById('product-shuffle');
		if (shuffleBtn) {
			shuffleBtn.addEventListener('click', function() {
				iso.updateSortData();
				iso.arrange({
					sortBy: 'random'
				});
			});
		}
	}

	// Blog isotope
	const blogIsotops = document.getElementById('blog-isotops');
	if (blogIsotops && typeof Isotope !== 'undefined') {
		new Isotope(blogIsotops, {
			itemSelector: '.post-blog'
		});
	}

	const blogIsotop = document.getElementById('blog-isotop');
	if (blogIsotop && typeof Isotope !== 'undefined') {
		new Isotope(blogIsotop, {
			itemSelector: '.img'
		});
	}
}

// GoogleMap init
function initGoogleMap() {
	const mapHolders = document.querySelectorAll('.mt-map-holder');
	mapHolders.forEach(holder => {
		if (typeof google !== 'undefined' && google.maps) {
			new GoogleMapAPI({
				container: holder,
				marker: 'C:/Users/Frederic/Desktop/Dropshipping/woo-nuxt-ds/images/map-logo.png',
				mapInfoContent: '.map-info',
				streetViewControl: false,
				mapTypeControl: false,
				scrollwheel: false,
				panControl: false,
				zoomControl: false
			});
		}
	});
}

// Content tabs init
function initTabs() {
	// Custom tab implementation
	const tabContainers = document.querySelectorAll('ul.producttabs, ul.mt-tabs');
	
	tabContainers.forEach(container => {
		const tabLinks = container.querySelectorAll('a');
		
		tabLinks.forEach(link => {
			link.addEventListener('click', function(e) {
				e.preventDefault();
				
				// Remove active class from all tabs
				container.querySelectorAll('li').forEach(li => {
					li.classList.remove('active');
				});
				
				// Add active class to current tab
				this.parentElement.classList.add('active');
				
				// Handle tab content switching
				const targetId = this.getAttribute('href');
				if (targetId && targetId.startsWith('#')) {
					// Hide all tab contents
					const allContents = document.querySelectorAll('.tab-content');
					allContents.forEach(content => {
						content.style.display = 'none';
					});
					
					// Show target content
					const targetContent = document.querySelector(targetId);
					if (targetContent) {
						targetContent.style.display = 'block';
					}
				}
			});
		});
	});
}

// Sticky header init
function initStickyHeader() {
	const header = document.getElementById('mt-header');
	if (!header) return;

	const headerOffset = header.offsetTop || 400;
	let flag = true;

	// Set header height
	header.style.height = header.offsetHeight + 'px';

	function scrollHandler() {
		if (window.scrollY > headerOffset) {
			if (flag) {
				flag = false;
				header.classList.add('sticky');
			}
		} else {
			if (!flag) {
				flag = true;
				header.classList.remove('sticky');
			}
		}

		// Remove sticky on mobile
		if (window.innerWidth <= 767) {
			header.classList.remove('sticky');
		}
	}

	scrollHandler();
	window.addEventListener('scroll', scrollHandler);
	window.addEventListener('resize', scrollHandler);
	window.addEventListener('orientationchange', scrollHandler);
}

// Custom scroll init
function initCustomScroll() {
	const scrollbar = document.getElementById('mt-productscrollbar');
	if (scrollbar) {
		// For custom scrollbar, you'd need to implement or use a library like SimpleBar
		// This is a placeholder for the mCustomScrollbar functionality
		console.log('Custom scrollbar would be initialized here');
	}
}

// Google Map API Class
class GoogleMapAPI {
	constructor(options) {
		this.options = {
			mapTypeId: google.maps.MapTypeId.ROADMAP,
			...options
		};
		this.init();
	}

	init() {
		this.findStructure();
		this.getInfoWindowContent();
		this.createMap();
		this.createMarker();
		this.createInfoWindow();
	}

	findStructure() {
		this.container = this.options.container;
		this.lat = parseFloat(this.container.getAttribute('data-lat'));
		this.lng = parseFloat(this.container.getAttribute('data-lng'));
		this.coords = new google.maps.LatLng(this.lat, this.lng);
		this.zoom = parseInt(this.container.getAttribute('data-zoom'));
		this.infoWindowContent = this.container.querySelector('.map-info');
		
		this.mapOptions = {
			mapTypeId: this.options.mapTypeId,
			panControl: this.options.panControl,
			zoomControl: this.options.zoomControl,
			streetViewControl: this.options.streetViewControl,
			mapTypeControl: this.options.mapTypeControl,
			center: this.coords,
			scrollwheel: this.options.scrollwheel,
			zoom: this.zoom
		};
	}

	getInfoWindowContent() {
		this.infoWindowContent = this.container.querySelector(this.options.mapInfoContent);
	}

	createMap() {
		this.map = new google.maps.Map(this.container, this.mapOptions);
	}

	createMarker() {
		this.marker = new google.maps.Marker({
			icon: this.options.marker,
			position: this.coords
		});

		this.marker.setMap(this.map);
	}

	createInfoWindow() {
		this.infoWindow = new google.maps.InfoWindow({
			content: this.infoWindowContent
		});
		
		this.marker.addListener('click', () => {
			this.infoWindow.open(this.map, this.marker);
		});
	}
}

// Responsive Layout helper
const ResponsiveHelper = (function() {
	let handlers = [];
	let prevWinWidth;
	let nativeMatchMedia = false;

	// Detect match media support
	if (window.matchMedia) {
		if (window.Window && window.matchMedia === Window.prototype.matchMedia) {
			nativeMatchMedia = true;
		} else if (window.matchMedia.toString().indexOf('native') > -1) {
			nativeMatchMedia = true;
		}
	}

	// Prepare resize handler
	function resizeHandler() {
		const winWidth = window.innerWidth;
		if (winWidth !== prevWinWidth) {
			prevWinWidth = winWidth;

			// Loop through range groups
			handlers.forEach(rangeObject => {
				// Disable current active area if needed
				Object.keys(rangeObject.data).forEach(property => {
					const item = rangeObject.data[property];
					if (item.currentActive && !matchRange(item.range[0], item.range[1])) {
						item.currentActive = false;
						if (typeof item.disableCallback === 'function') {
							item.disableCallback();
						}
					}
				});

				// Enable areas that match current width
				Object.keys(rangeObject.data).forEach(property => {
					const item = rangeObject.data[property];
					if (!item.currentActive && matchRange(item.range[0], item.range[1])) {
						item.currentActive = true;
						if (typeof item.enableCallback === 'function') {
							item.enableCallback();
						}
					}
				});
			});
		}
	}

	window.addEventListener('load', resizeHandler);
	window.addEventListener('resize', resizeHandler);
	window.addEventListener('orientationchange', resizeHandler);

	// Test range
	function matchRange(r1, r2) {
		let mediaQueryString = '';
		if (r1 > 0) {
			mediaQueryString += '(min-width: ' + r1 + 'px)';
		}
		if (r2 < Infinity) {
			mediaQueryString += (mediaQueryString ? ' and ' : '') + '(max-width: ' + r2 + 'px)';
		}
		return matchQuery(mediaQueryString, r1, r2);
	}

	// Media query function
	function matchQuery(query, r1, r2) {
		if (window.matchMedia && nativeMatchMedia) {
			return matchMedia(query).matches;
		} else if (window.styleMedia) {
			return styleMedia.matchMedium(query);
		} else if (window.media) {
			return media.matchMedium(query);
		} else {
			return prevWinWidth >= r1 && prevWinWidth <= r2;
		}
	}

	// Range parser
	function parseRange(rangeStr) {
		const rangeData = rangeStr.split('..');
		const x1 = parseInt(rangeData[0], 10) || -Infinity;
		const x2 = parseInt(rangeData[1], 10) || Infinity;
		return [x1, x2].sort((a, b) => a - b);
	}

	// Export public functions
	return {
		addRange: function(ranges) {
			// Parse data and add items to collection
			const result = { data: {} };
			Object.keys(ranges).forEach(property => {
				const data = ranges[property];
				result.data[property] = {
					range: parseRange(property),
					enableCallback: data.on,
					disableCallback: data.off
				};
			});
			handlers.push(result);

			// Call resizeHandler to recalculate all events
			prevWinWidth = null;
			resizeHandler();
		}
	};
})();