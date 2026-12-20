(function () {
  "use strict";

  if (!window.gsap || !window.ScrollTrigger || !window.MotionPathPlugin) return;

  const { gsap, ScrollTrigger, MotionPathPlugin } = window;
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

  const toggleActions = "play reverse play reverse";

  /* Hero */
  function initHero() {
    const section = document.querySelector("#top");
    const visual = section && section.querySelector(".hero-visual");
    if (!section || !visual) return;

    gsap.context(() => {
      gsap.from(".hero-copy", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions
        }
      });

      const icons = gsap.utils.toArray(".float-icon");
      gsap.from(icons, {
        scale: 0.4,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions
        }
      });

      icons.forEach((icon, i) => {
        gsap.to(icon, {
          y: i % 2 === 0 ? -18 : 16,
          x: i % 3 === 0 ? 10 : -8,
          rotation: i % 2 === 0 ? 8 : -6,
          duration: 2.4 + (i % 4) * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.12 * i
        });
      });
    }, section);
  }

  /* About */
  function initAbout() {
    const section = document.querySelector("#about");
    if (!section) return;

    gsap.context(() => {
      gsap.from(".about-hello", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions
        }
      });

      gsap.utils.toArray(".about-line").forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0.12, y: 40 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              end: "top 45%",
              scrub: 0.6
            }
          }
        );
      });
    }, section);
  }

  /* Tech stack — pinned, scrubbed swoop cards */
  function initSkills() {
    const section = document.querySelector("#skills");
    const stage = section && section.querySelector(".skills-stage");
    if (!section || !stage) return;

    let ctx = null;
    let resizeTimer;

    const build = () => {
      if (ctx) ctx.revert();

      ctx = gsap.context(() => {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const cards = gsap.utils.toArray(".swoop-card");
        const tl = gsap.timeline();

        cards.forEach((card, i) => {
          const lane = 0.5 * h + ((i % 5) - 2) * Math.min(72, 0.09 * h);
          const dir = (i % 2 === 0 ? -1 : 1) * Math.min(110, 0.14 * h);
          const yStart = lane + dir;
          const yEnd = lane - 0.6 * dir;

          gsap.set(card, {
            x: -220,
            y: yStart,
            opacity: 0,
            rotate: -18,
            scale: 0.72
          });

          const start = 0.2 * i;

          tl.to(
            card,
            {
              motionPath: {
                path: [
                  { x: -220, y: yStart },
                  { x: 0.2 * w, y: yStart + 0.25 * dir },
                  { x: 0.5 * w, y: lane },
                  { x: 0.78 * w, y: yEnd },
                  { x: w + 240, y: yEnd - 0.2 * dir }
                ],
                curviness: 1.7
              },
              rotate: 16,
              scale: 1,
              duration: 1.25,
              ease: "none"
            },
            start
          );
          tl.to(card, { opacity: 1, duration: 0.12, ease: "none" }, start);
          tl.to(card, { opacity: 0, duration: 0.16, ease: "none" }, start + 1.05);
        });

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: `+=${Math.max(2800, 220 * cards.length)}`,
          pin: true,
          scrub: 1.15,
          animation: tl,
          anticipatePin: 1
        });
      }, section);
    };

    build();

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 180);
    });
  }

  /* Projects */
  function initProjects() {
    const section = document.querySelector("#projects");
    if (!section) return;

    gsap.context(() => {
      gsap.from(".project-intro", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions
        }
      });

      gsap.utils.toArray(".project-item").forEach((item) => {
        gsap.from(item, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions
          }
        });
      });

      const more = section.querySelector(".projects-more");
      if (more) {
        gsap.from(more, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: more,
            start: "top 90%",
            toggleActions
          }
        });
      }
    }, section);
  }

  /* Experience */
  function initExperience() {
    const section = document.querySelector("#experience");
    if (!section) return;

    gsap.context(() => {
      gsap.from(".exp-intro", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions
        }
      });

      gsap.utils.toArray(".exp-item").forEach((item, i) => {
        gsap.from(item, {
          y: 80,
          opacity: 0,
          rotate: i % 2 === 0 ? -4 : 4,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions
          }
        });
      });

      gsap.utils.toArray(".exp-logo").forEach((logo, i) => {
        gsap.to(logo, {
          y: i % 2 === 0 ? -14 : 12,
          rotate: i % 2 === 0 ? 4 : -6,
          duration: 3.2 + 0.4 * i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }, section);
  }

  /* Contact */
  function initContact() {
    const section = document.querySelector("#contact");
    if (!section) return;

    gsap.context(() => {
      gsap.from(".contact-line", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions
        }
      });
    }, section);
  }

  initHero();
  initAbout();
  initSkills();
  initProjects();
  initExperience();
  initContact();

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refresh);
  }
})();
