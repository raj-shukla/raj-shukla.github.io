$(document).ready(function() {
    
    /* Sticky navigation */
    
    $('.js--section-about').waypoint(function(direction) {
        if (direction == 'down') {
            $('nav').addClass('sticky');
        } else {
            $('nav').removeClass('sticky');
        }
    }, {
        offset: '60px'
    });
    
 
    
    
    /* Navigation scroll */
    
    // Select all links with hashes
    $('a[href*="#"]')
      // Remove links that don't actually link to anything
      .not('[href="#"]')
      .not('[href="#0"]')
      .click(function(event) {
        // On-page links
        if (
          location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') 
          && 
          location.hostname == this.hostname
        ) {
          // Figure out element to scroll to
          var target = $(this.hash);
          target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
          // Does a scroll target exist?
          if (target.length) {
            // Only prevent default if animation is actually gonna happen
            event.preventDefault();
            $('html, body').animate({
              scrollTop: target.offset().top
            }, 1000, function() {
              // Callback after animation
              // Must change focus!
              var $target = $(target);
              $target.focus();
              if ($target.is(":focus")) { // Checking if the target was focused
                return false;
              } else {
                $target.attr('tabindex','-1'); // Adding tabindex for elements not focusable
                $target.focus(); // Set focus again
              };
            });
          }
        }
      });
    
    
 
    
    /* Animations on scroll*/
    
     $('.js--wp-4').waypoint(function(direction) {
        $('.js--wp-4').addClass('animated pulse');
    },{
        offset: '50%'
    });
    
    
    
    
    /* Mobile navigation */
    
    $('.js--nav-icon').click(function() {
        var nav = $('.js--main-nav');
        var icon = $('.js--nav-icon i');
        
        nav.slideToggle(200);
        
        if (icon.hasClass('ion-navicon-round')) {
            icon.addClass('ion-close-round');
            icon.removeClass('ion-navicon-round');
        } else {
            icon.addClass('ion-navicon-round');
            icon.removeClass('ion-close-round');
        }
    });
    
});



/* -------------------------------------------- */
/* PUBLICATION FILTERS                          */
/* -------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(
        ".publication-filter"
    );

    const publications = document.querySelectorAll(
        ".publication-entry"
    );

    const groups = document.querySelectorAll(
        ".publication-group"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter = button.dataset.filter;

            // Update selected filter button

            buttons.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Show matching publications

            publications.forEach(function (paper) {

                const matches =
                    filter === "all" ||
                    paper.dataset.type === filter;

                paper.hidden = !matches;

            });

            // Hide years with no matching publications

            groups.forEach(function (group) {

                const visiblePapers = group.querySelectorAll(
                    ".publication-entry:not([hidden])"
                );

                group.hidden = visiblePapers.length === 0;

            });

        });

    });

});

