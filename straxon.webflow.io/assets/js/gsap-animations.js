/**
 * GSAP Animations
 * All scroll animations, word animations, card reveals, and progress bars
 * 
 * @package YourThemeName
 * @version 1.0.0
 */

(function() {
    "use strict";

  function initCounter() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll(".counter-wrapper").forEach(function(counter) {
      if (counter.dataset.counterInitialized === "true") {
        return;
      }

      var target = parseInt(counter.getAttribute("data-target"), 10);
      var section = counter.closest(".counters-wrapper");

      if (isNaN(target) || !section) {
        return;
      }

      counter.dataset.counterInitialized = "true";
      var counterValue = { value: 0 };

      gsap.to(counterValue, {
        value: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true
        },
        onUpdate: function() {
          var value = Math.floor(counterValue.value);
          counter.textContent = value < 10 ? "0" + value : value;
        },
        onComplete: function() {
          counter.textContent = target < 10 ? "0" + target : target;
        }
      });
    });
  }

  window.initCounter = initCounter;

    function initHomeThreeMenuAnimation() {
        var menu = document.getElementById("mobileMenu");
        var menuItems = menu && menu.querySelectorAll(
            " .navbar-three-dropdown, .navbar-three-menu-right"
        );

        if (
            !menu ||
            !menuItems.length ||
            !window.bootstrap ||
            !window.bootstrap.Offcanvas ||
            menu.dataset.gsapMenuInitialized ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        menu.dataset.gsapMenuInitialized = "true";

        var allowOffcanvasHide = false;
        var finishCloseAfterReverse = false;
        gsap.set(menuItems, { autoAlpha: 0, y: 24 });

        var menuTimeline = gsap.timeline({
            paused: true,
            onReverseComplete: function() {
                if (!finishCloseAfterReverse) return;

                finishCloseAfterReverse = false;
                allowOffcanvasHide = true;
                window.bootstrap.Offcanvas.getOrCreateInstance(menu).hide();
            }
        });

        menuTimeline.to(menuItems, {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            stagger: 0.07
        });

        menu.addEventListener("show.bs.offcanvas", function() {
            menuTimeline.restart();
        });

        menu.addEventListener("hide.bs.offcanvas", function(event) {
            if (allowOffcanvasHide) {
                allowOffcanvasHide = false;
                return;
            }

            event.preventDefault();
            if (menuTimeline.progress() === 0) {
                allowOffcanvasHide = true;
                window.bootstrap.Offcanvas.getOrCreateInstance(menu).hide();
                return;
            }

            finishCloseAfterReverse = true;
            menuTimeline.reverse();
        });
    }

    function initGSAPAnimations() {
        
        gsap.registerPlugin(ScrollTrigger, ModifiersPlugin);
        initHomeThreeMenuAnimation();

        var brandingStack = document.querySelector(".home-three-branding-stack");
        if (brandingStack) {
          var servicePanels = gsap.utils.toArray(".home-three-brand-item", brandingStack);

          if (servicePanels.length > 1) {
            var brandingMedia = gsap.matchMedia();

            brandingMedia.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", function() {
              brandingStack.classList.add("is-stacked");
              gsap.set(servicePanels, {
                autoAlpha: 1,
                yPercent: 100,
                zIndex: function(index) {
                  return index + 1;
                }
              });
              gsap.set(servicePanels[0], { yPercent: 0 });

              var brandingTimeline = gsap.timeline({
                scrollTrigger: {
                  trigger: brandingStack,
                  start: "top top",
                  end: function() {
                    return "+=" + window.innerHeight * (servicePanels.length - 1);
                  },
                  pin: true,
                  pinSpacing: true,
                  anticipatePin: 1,
                  scrub: 1,
                  invalidateOnRefresh: true
                }
              });

              servicePanels.slice(1).forEach(function(panel, index) {
                brandingTimeline.fromTo(panel, {
                  yPercent: 100
                }, {
                  yPercent: 0,
                  duration: 1,
                  ease: "none"
                }, index);
              });

              return function() {
                brandingStack.classList.remove("is-stacked");
              };
            });
          }
        }

        /* ===============================
           WORD SCROLL ANIMATION
        =============================== */
        function wordScrollAnimation(sectionSelector, textSelector) {
            var section = document.querySelector(sectionSelector);
            if (!section) return;

            var textEls = document.querySelectorAll(textSelector);
            if (!textEls.length) return;

            textEls.forEach(function(textEl) {
                if (textEl.classList.contains("word-animated")) return;
                textEl.classList.add("word-animated");

                var words = textEl.innerText.trim().split(" ");
                var html = '';
                
                words.forEach(function(word) {
                    html += '<span class="word">' + word + '</span><span class="space"> </span>';
                });
                
                textEl.innerHTML = html;

                var wordEls = textEl.querySelectorAll(".word");

                gsap.timeline({
                    scrollTrigger: {
                        trigger: textEl,
                        start: "top 80%",
                        end: "top 20%",
                        scrub: true
                    }
                }).to(wordEls, {
                    opacity: 1,
                    y: 0,
                    color: "#fff",
                    stagger: 0.05,
                    ease: "none"
                });
            });
        }

        /* === CALL WORD ANIMATIONS === */
        wordScrollAnimation('.service-three-connection', '.service-three-text');
        wordScrollAnimation('.home-three-skills', '.home-three-skills .home-three-skills-description p');
        wordScrollAnimation('.tp-home-about-story', '.tp-home-about-video-desc');
         wordScrollAnimation('.about-one-counter-left', '.counter-left-text');
         wordScrollAnimation('.tp-feature-intro', '.tp-feature-intro-text');

       
        // HOME ONE ABOUT US 
          gsap.registerPlugin(ScrollTrigger);

    gsap.to(".story-image-wrapper .scroll-image", {
      y: -30,
      ease: "none",

      scrollTrigger: {
        trigger: ".story-image-wrapper",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,

        // markers: true
      }
    });

   

        /* ===============================
           FOUR CARDS REVEAL ANIMATION
        =============================== */
    
var portfolioImages = gsap.utils.toArray(
  ".home-one-work .portfolio-card-image > img"
);

portfolioImages.forEach(function (image) {
  var imageFrame = image.closest(".portfolio-card-image");
  if (!imageFrame) return;

  gsap.fromTo(
    image,
    {
      scale: 1.1,
      y: window.matchMedia("(max-width: 767px)").matches ? -16 : -32
    },
    {
      scale: 1,
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: imageFrame,
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
        invalidateOnRefresh: true
      }
    }
  );
});

//
  
        // **********************
        // caer active
         // **********************
        gsap.registerPlugin(ScrollTrigger);
        const cards = document.querySelectorAll(".process-card");
        const flexContainer = document.getElementById("processFlex");
        if (cards.length && flexContainer) {

        let activeIndex = 0;

        function isDesktop() {
          return window.innerWidth >= 992;
        }

        /* ---------------------------------
           Desktop GSAP animation (992px+)
           - only click event, no hover
        --------------------------------- */
        function expandCard(index) {
          if (!isDesktop()) return;
          if (index === activeIndex) return;

          const prevActive = cards[activeIndex];
          const newActive = cards[index];

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut", duration: 0.7 }
          });

          // Collapse others
          cards.forEach((card, i) => {
            if (i !== index) {
              tl.to(card, {
                flexBasis: "100px",
                flexGrow: 0,
                flexShrink: 1,
                duration: 0.6
              }, 0);
            }
          });

          // Expand new active
          tl.to(newActive, {
            flexBasis: "380px",
            flexGrow: 1,
            flexShrink: 0,
            duration: 0.7
          }, 0);

          // Update active class
          tl.call(() => {
            prevActive.classList.remove("active");
            newActive.classList.add("active");
            activeIndex = index;
          }, [], 0.2);

          // Active shadow
          tl.to(newActive, {
            boxShadow: "0 20px 40px -12px rgba(0,0,0,0.12)",
            duration: 0.4
          }, 0);
          tl.to(prevActive, {
            boxShadow: "0 12px 30px -8px rgba(0,0,0,0.06)",
            duration: 0.4
          }, 0);
        }

        /* ---------------------------------
           Mobile/Tablet (< 992px)
           - show full card design (no collapse)
           - just toggle active class for styling
        --------------------------------- */
        function activateCard(index) {
          if (isDesktop()) return;
          if (index === activeIndex) return;

          cards.forEach((card) => card.classList.remove("active"));
          cards[index].classList.add("active");
          activeIndex = index;
        }

        /* ---------------------------------
           Click events
        --------------------------------- */
        cards.forEach((card, index) => {
          card.addEventListener("click", function (e) {
            if (e.target.closest(".toggle-btn")) return;
            if (isDesktop()) {
              expandCard(index);
            } else {
              activateCard(index);
            }
          });

          const btn = card.querySelector(".toggle-btn");
          if (btn) {
            btn.addEventListener("click", function (e) {
              e.preventDefault();
              e.stopPropagation();
              if (isDesktop()) {
                expandCard(index);
              } else {
                activateCard(index);
              }
            });
          }
        });

        /* ---------------------------------
           Resize handler – kill tweens on resize
        --------------------------------- */
        let resizeTimer;
        window.addEventListener("resize", function () {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(function () {
            if (!isDesktop()) {
              cards.forEach((card) => {
                gsap.killTweensOf(card);
                gsap.set(card, {
                  clearProps: "flexBasis,flexGrow,flexShrink,boxShadow"
                });
              });
          
            } else {
              cards.forEach((card, i) => {
                if (i !== activeIndex) {
                  card.classList.remove("active");
                  gsap.set(card, { flexBasis: "100px", flexGrow: 0, flexShrink: 1 });
                } else {
                  card.classList.add("active");
                  gsap.set(card, { flexBasis: "380px", flexGrow: 1, flexShrink: 0 });
                }
              });
            }
          }, 200);
        });

        if (isDesktop()) {
          cards.forEach((card, i) => {
            if (i === activeIndex) {
              card.classList.add("active");
              gsap.set(card, { flexBasis: "380px", flexGrow: 1, flexShrink: 0 });
            } else {
              card.classList.remove("active");
              gsap.set(card, { flexBasis: "100px", flexGrow: 0, flexShrink: 1 });
            }
          });
        } else {
          cards.forEach((card, i) => {
            if (i === activeIndex) card.classList.add("active");
            else card.classList.remove("active");
          });
        }
        }


        // Check if GSAP is loaded


  
        /* ===============================
           PROGRESS BAR
        =============================== */
        var progressSection = document.querySelector(".progress-scroll");
        if (progressSection) {
            var bars = progressSection.querySelectorAll(".about-progress-gradiant-bar");
            
            if (bars.length > 0) {
                var targetWidths = [95, 91, 98];
                
                gsap.fromTo(bars, { width: "0%" }, {
                    width: function(i) {
                        return (targetWidths[i] || targetWidths[0]) + "%";
                    },
                    duration: 1.5,
                    ease: "power2.out",
                    stagger: 0.3,
                    scrollTrigger: {
                        trigger: progressSection,
                        start: "top 80%",
                        once: true
                    }
                });
            }
        }

        /* ===============================
           LINE SCROLL
        =============================== */
        gsap.utils.toArray(".scroll-line").forEach(function(line) {
            gsap.fromTo(
                line,
                { height: 0 },
                {
                    height: "100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".home-two-portfolio-section",
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                }
            );
        });

       
        /* ===============================
           SCROLL INDICATOR
        =============================== */
        var scrollIndicator = document.querySelector(".tp-scroll-indicator__line");
        if (scrollIndicator) {
            gsap.fromTo(
                scrollIndicator,
                { y: -15, opacity: 0 },
                {
                    y: 3,
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    repeat: -1,
                    yoyo: true
                }
            );
        }

      
        // storyBarAnimation
function storyBarAnimation() {
    const sections = document.querySelectorAll(".tp-home-about-video");

    if (!sections.length || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    sections.forEach(function (section) {

        const storyLine = section.querySelector(".tp-about-story-line");
        const storyBar = section.querySelector(".tp-about-story-bar");

        if (!storyLine || !storyBar) {
            return;
        }

        const start = section.getAttribute("data-story-start") || "top top";
        const end = section.getAttribute("data-story-end") || "bottom bottom";

        gsap.set(storyBar, {
            height: "20%",
            y: 0
        });

        gsap.to(storyBar, {
            y: function () {
                return storyLine.offsetHeight - storyBar.offsetHeight;
            },
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: start,
                end: end,
                scrub: 1,
                invalidateOnRefresh: true
            }
        });
    });
}

storyBarAnimation();


// AWARD
gsap.registerPlugin(ScrollTrigger);

var awardImages = document.querySelectorAll(
    ".home-one-award .award-images-wrapper"
);

awardImages.forEach(function (awardImage) {

    gsap.set(awardImage, {
        xPercent: 100
    });

    gsap.to(awardImage, {
        xPercent: 0,
        ease: "none",
        scrollTrigger: {
            trigger: awardImage,
            start: "top 85%",
            end: "top 40%",
            scrub: 1,
            invalidateOnRefresh: true
        }
    });

});

// HOME THREE BANNE
 (() => {
        const hero = document.querySelector('[data-home-three-hero]');
        const image = hero?.querySelector('[data-home-three-hero-image]');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (!hero || !image || reduceMotion.matches || !window.matchMedia('(pointer: fine)').matches) return;

        hero.addEventListener('pointermove', (event) => {
          const bounds = hero.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          image.style.setProperty('--hero-shift-x', `${x * -14}px`);
          image.style.setProperty('--hero-shift-y', `${y * -10}px`);
        });

        hero.addEventListener('pointerleave', () => {
          image.style.setProperty('--hero-shift-x', '0px');
          image.style.setProperty('--hero-shift-y', '0px');
        });
      })();

    

        ScrollTrigger.refresh();

    }

    window.initGSAPAnimations = initGSAPAnimations;

    

})();



      