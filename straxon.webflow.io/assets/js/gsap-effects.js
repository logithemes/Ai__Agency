/**
 * GSAP Utilities
 * Marquee, image hover, cursor effects, screenshot loop, and projects mouse move
 * All GSAP-based utility functions
 * 
 * @package YourThemeName
 * @version 1.0.0
 */

(function() {
    "use strict";

    function initGSAPUtilities() {

        /* ===============================
           EXPLORE CURSOR
        =============================== */
      var explore = document.querySelector(".explore-now");

if (explore) {
    // Initially hide the explore cursor
    gsap.set(explore, {
        opacity: 0,
        scale: 0
    });

    var cards = gsap.utils.toArray(
        ".landing-explore, .service-sticky, .blog-three-posts-image, .portfolio-sticky-images"
    );

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            gsap.to(explore, {
                opacity: 1,
                scale: 1,
                duration: 0.7,
                ease: "power2.out"
            });
        });

        card.addEventListener("mouseleave", function () {
            gsap.to(explore, {
                opacity: 0,
                scale: 0,
                duration: 0.7,
                ease: "power2.out"
            });
        });

        card.addEventListener("mousemove", function (e) {
            gsap.to(explore, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.2,
                ease: "power2.out"
            });
        });

    });
}
     
        /* ===============================
           MARQUEE
        =============================== */
        function fillWithClones(train) {
            if (!train || !train.parentElement) return 0;
            
            var containerWidth = train.parentElement.offsetWidth;
            var totalWidth = train.scrollWidth;
            
            while (totalWidth < containerWidth && train.children.length > 0) {
                var children = Array.from(train.children);
                children.forEach(function(child) {
                    if (child) train.appendChild(child.cloneNode(true));
                });
                totalWidth = train.scrollWidth;
            }
            return totalWidth;
        }

          function initHomepageMarquees() {
            document.querySelectorAll(".homepage-marquee-track").forEach(function(train) {
              var group = train.querySelector(".homepage-marquee-group");
              if (!group || !train.parentElement) return;

              var gap = parseFloat(window.getComputedStyle(train).columnGap) || 0;
              var period = group.getBoundingClientRect().width + gap;
              if (!period) return;

              while (train.scrollWidth < train.parentElement.clientWidth + period) {
                var clone = group.cloneNode(true);
                clone.setAttribute("aria-hidden", "true");
                clone.setAttribute("inert", "");
                train.appendChild(clone);
              }

              var movesRight = train.classList.contains("marquee-train-right");
              gsap.killTweensOf(train);
              gsap.set(train, { x: movesRight ? -period : 0 });
              gsap.to(train, {
                x: movesRight ? 0 : -period,
                duration: 50,
                ease: "none",
                repeat: -1
              });
            });
          }

          initHomepageMarquees();
          var homepageMarqueeResizeTimer;
          window.addEventListener("resize", function() {
            window.clearTimeout(homepageMarqueeResizeTimer);
            homepageMarqueeResizeTimer = window.setTimeout(initHomepageMarquees, 150);
          });

          document.querySelectorAll(".marquee-train-left:not(.homepage-marquee-track), .home-three-marquee").forEach(function(train) {
            if (!train) return;
            var trainWidth = fillWithClones(train);
            if (trainWidth > 0) {
                gsap.to(train, {
                    x: "-=" + trainWidth,
                    duration: 50,
                    ease: "none",
                    repeat: -1,
                    modifiers: {
                        x: gsap.utils.unitize(function(x) {
                            return parseFloat(x) % (trainWidth / 2);
                        })
                    }
                });
            }
        });

        document.querySelectorAll(".marquee-train-right:not(.homepage-marquee-track)").forEach(function(train) {
            if (!train) return;
            var trainWidth = fillWithClones(train);
            if (trainWidth > 0) {
                gsap.to(train, {
                    x: "+=" + trainWidth,
                    duration: 20,
                    ease: "none",
                    repeat: -1,
                    modifiers: {
                        x: gsap.utils.unitize(function(x) {
                            return parseFloat(x) % (trainWidth / 2);
                        })
                    }
                });
            }
        });


        // ABOUT US HOME TWO INFINITY LOOP
        
    document.querySelectorAll(".who-we-are-marquee").forEach(function (track) {

        // Clone until content is at least twice the viewport width
        while (track.scrollWidth < window.innerWidth * 2) {
            track.innerHTML += track.innerHTML;
        }

        const moveWidth = track.scrollWidth / 2;

        gsap.to(track, {
            x: -moveWidth,
            duration: 30,
            ease: "none",
            repeat: -1,
            modifiers: {
                x: function (x) {
                    return (parseFloat(x) % moveWidth) + "px";
                }
            }
        });

    });


// GSAP POSITION STICKY IMAGES WITH NUMBER
   
        /* ===============================
           IMAGE 3D HOVER
        =============================== */
        document.querySelectorAll(".img-hover-3d").forEach(function(img) {
            if (!img) return;
            
            img.addEventListener("mousemove", function(ev) {
                var rect = img.getBoundingClientRect();
                var offsetX = ev.clientX - rect.left;
                var offsetY = ev.clientY - rect.top;
                var rotateY = gsap.utils.clamp(-15, 15, ((offsetX / rect.width) - 0.9) * 10);
                var rotateX = gsap.utils.clamp(-15, 15, ((offsetY / rect.height) - 0.9) * -10);
                
                gsap.to(img, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    transformPerspective: 10000,
                    ease: "power2.out",
                    duration: 0.3
                });
            });
            
            img.addEventListener("mouseleave", function() {
                gsap.to(img, {
                    rotationX: 0,
                    rotationY: 0,
                    ease: "power2.out",
                    duration: 0.5
                });
            });
        });


    }

    window.initGSAPUtilities = initGSAPUtilities;

})();



