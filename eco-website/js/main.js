// js/main.js
// Javascript code for website made by me

document.addEventListener('DOMContentLoaded', function() { // wait for page to load

    // Mobile Navigation Toggle
    // get the toggle button
    var mobileToggle = document.getElementById('mobile-toggle');
    // get nav links
    var navLinks = document.getElementById('nav-links');

    if(mobileToggle == null) {
        // do nothing
    } else {
        mobileToggle.addEventListener('click', function() {
            // toggle the active class
            navLinks.classList.toggle('active');
            
            // Toggle icon from bars to x
            var icon = mobileToggle.querySelector('i');
            if(navLinks.classList.contains('active') == true) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Scroll Header Style
    // finding the header
    var header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        // if user scrolls down 50 pixels
        if(window.scrollY > 50) {
            header.classList.add('scrolled'); // make header dark
        } else {
            // Only remove if not already forced
            if(document.body.classList.contains('force-scrolled-header') == false) {
                // check if page is index page
                var isIndexPage = window.location.pathname.includes('index.html');
                var isRootPath = window.location.pathname === '/';
                
                if(isIndexPage == true || isRootPath == true) {
                    header.classList.remove('scrolled');
                }
            }
        }
    });

    // Scroll Reveal Animation Builder (found this online to animate)
    var observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    var observer = new IntersectionObserver(function(entries, observer) {
        // using for loop instead of forEach just to be sure
        for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            if (entry.isIntersecting == true) {
                entry.target.classList.add('visible'); // show it
                observer.unobserve(entry.target); // Stop observing once visible to save memory
            }
        }
    }, observerOptions);

    var animatedElements = document.querySelectorAll('.animate-on-scroll');
    for (var j = 0; j < animatedElements.length; j++) {
        var el = animatedElements[j];
        observer.observe(el); // observe every element
    }

});
