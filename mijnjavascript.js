

gsap.registerPlugin(ScrollTrigger);


gsap.from("#intro-tekst h2", {

     y: -110,
     opacity: 0,
     duration: 1.5,
     scrollTrigger: {
        trigger: "#intro-tekst h2",
        start: "top 39%",
        markers: false
    }
  });

gsap.from("#visie h2", {
    y: -70,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: "#visie h2",
        start: "top 35%",
        markers: false
    }
});

gsap.from("#hartcoaching h2", {
    x: -80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: "#hartcoaching h2",
        start: "top 80%",
        markers: false
    }
});

gsap.from("#list h2", {
    x: 80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: "#list h2",
        start: "top 80%",
        markers: false
    }
});

gsap.from("#overmij h2", {
    x: -80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
         trigger: "#overmij h2",
        start: "top 80%",
    markers: false
    }
});

gsap.from("#contactp > h2", {
    y: -100,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: "#contactp > h2",
        start: "top 30%",
        markers: false
    }
});

gsap.from("#tarieven h2", {
    y: -107,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: "#tarieven h2",
        start: "top 37%",
        markers: false
    }
});

 gsap.from("#contactgegevens h2", {
    y: -107,
    opacity: 0,
 duration: 1.5,
    scrollTrigger: {
        trigger: "#contactgegevens h2",
        start: "top 37%",
          markers: false
    }
 });