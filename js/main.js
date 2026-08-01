/*
 * CodeBridge Africa — Author Website Template
 * main.js
 *
 * This file wires up all the interactive behaviour on the page:
 *   1. The mobile "burger" menu open/close toggle
 *   2. The two content sliders (About Me / Quotes, and Blog)
 *   3. The animated number counters in the stats strip
 *
 * It relies on two third-party libraries loaded before this file in
 * index.html: jQuery (the "$" function) and the Slick slider plugin
 * (the ".slick()" method). Both must be loaded first, or the code
 * below will throw errors.
 */

// $(document).ready(...) waits until the browser has finished
// building the page's HTML (the DOM) before running the code inside.
// This prevents bugs caused by trying to select an element that the
// browser hasn't created yet.
$(document).ready(function() {

	/* --------------------------------------------------------------
	 * Mobile navigation burger menu
	 * ------------------------------------------------------------ */
	// Runs whenever the burger icon (.burger-container) is clicked.
	$('.burger-container').on('click', function() {

		// Slides the full-screen menu open if it's hidden, or closed
		// if it's already open. 'slow' controls the animation speed.
		$('.main-navigation').toggle('slow');

		// While the menu is open we don't want the page to scroll
		// behind it, so we add a class that sets "overflow: hidden"
		// on <body> (see .stop-scroll in style.css). We remove that
		// class again once the menu is closed.
		if ($('#myBtn').hasClass('change')) {
			$('body').addClass('stop-scroll');
		} else {
			$('body').removeClass('stop-scroll');
		}
	});


	/* --------------------------------------------------------------
	 * "About me" slider
	 * Turns the .about-me-slider container into a carousel showing
	 * one slide at a time, with custom previous/next arrow buttons.
	 * ------------------------------------------------------------ */
	$('.about-me-slider').slick({
		slidesToShow: 1,
		prevArrow: '<span class="span-arrow slick-prev"><</span>',
		nextArrow: '<span class="span-arrow slick-next">></span>'
	});

	/* --------------------------------------------------------------
	 * Blog slider
	 * Same idea as above, but shows 2 posts at a time on wide
	 * screens. The "responsive" option tells Slick to switch to
	 * showing only 1 post once the browser window is 768px wide
	 * or narrower (e.g. on phones/tablets).
	 * ------------------------------------------------------------ */
	$('.blog-slider').slick({
		slidesToShow: 2,
		prevArrow: '<span class="span-arrow slick-prev"><</span>',
		nextArrow: '<span class="span-arrow slick-next">></span>',
		responsive: [
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 1
				}
			}
		]
	});

});


/* --------------------------------------------------------------
 * Animated stats counter
 * Watches the page scroll position, and once the stats strip
 * (.single-count) scrolls into view, animates each number from 0
 * up to its target value (read from the "data-count" attribute
 * in index.html).
 * ---------------------------------------------------------------
 * This code runs outside $(document).ready() because it needs to
 * keep listening for scroll events for as long as the page is open,
 * not just run once when the page first loads.
 */

// Simple flag so the counting animation only ever runs once, even
// though the scroll event fires many times per second while
// scrolling.
var counta = 0;

$(window).scroll(function(e) {

	var statisticNumbers = $('.single-count');

	// Only do this work if the stats strip actually exists on the page.
	if (statisticNumbers.length) {

		// The pixel position where the stats strip is considered
		// "in view": its top position minus one screen height, so
		// the animation starts a little before it's fully visible.
		var oTop = statisticNumbers.offset().top - window.innerHeight;

		// counta == 0 means "hasn't animated yet". Once the visitor
		// has scrolled past oTop, start the animation and flip
		// counta to 1 so this never runs a second time.
		if (counta == 0 && $(window).scrollTop() > oTop) {

			// Loop over every number in the stats strip and animate
			// each one individually.
			$('.count').each(function() {
				var $this = $(this),
					countTo = $this.attr('data-count'); // the target number

				// jQuery's .animate() can animate any numeric value over
				// time — here we animate a plain JS object's "countNum"
				// property from the number currently shown up to countTo.
				$({ countNum: $this.text() }).animate(
					{ countNum: countTo },
					{
						duration: 2000, // 2 seconds
						easing: 'swing',
						// step() fires on every animation frame — update
						// the on-screen number, rounded down to a whole number.
						step: function() {
							$this.text(Math.floor(this.countNum));
						},
						// complete() fires once, when the animation finishes —
						// set the exact final value (avoids any rounding gap).
						complete: function() {
							$this.text(this.countNum);
						}
					}
				);
			});

			counta = 1; // mark as done so this block never runs again
		}
	}

});
