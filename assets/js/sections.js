/* =====================================================================
   Seções Safety, FAQ, Reviews, CTA e Footer (Parte do junin).
   Depende de script.js, carregado antes: translations, greetings,
   currentLanguage, WHATSAPP_NUMBER e os botões [data-lang].
   Fica dentro de um bloco para não colidir com os nomes de script.js.
   ===================================================================== */
(() => {
  /* ===== Traduções das seções (somadas ao objeto translations do hero) ===== */
  const sectionTranslations = {
    en: {
      safetyTitle1: "Travel safely,", safetyTitle2: "enjoy freely", safetyCta: "Plan your ride",
      safetyText: "Booking your ride in advance means a planned route and a driver waiting for you. All that is left is to enjoy.",
      faqTitle: "Frequently asked questions",
      faqQ1: "How do I request a quote?",
      faqA1: "Fill in the form at the top of this page or message us on WhatsApp with your pickup, destination, date, time and number of passengers. We reply with a personalized quote, free of charge.",
      faqQ2: "What happens if my flight is delayed?",
      faqA2: "Add your flight number when you request your quote. We follow your arrival and your driver adjusts the pickup time to when you actually land.",
      faqQ3: "Can I add stops along the way?",
      faqA3: "Yes. List your stops in the “Stops” field of the quote form and we include them in your route and price.",
      faqQ4: "Do you provide child car seats?",
      faqA4: "Yes, on request. Tick “I need a child car seat” in the quote form and tell us the child's age so we bring the right seat.",
      reviewsTitle: "What our travelers say",
      ctaTitle: "Request your personalized quote on WhatsApp", ctaButton: "Chat on WhatsApp",
      footerMenu: "Menu", carouselPrev: "Previous", carouselNext: "Next", carouselGoTo: "Go to position {n} of {total}",
      carouselPause: "Pause slideshow", carouselPlay: "Play slideshow"
    },
    pt: {
      safetyTitle1: "Viaje com segurança,", safetyTitle2: "aproveite sem preocupação", safetyCta: "Planeje seu trajeto",
      safetyText: "Reservar seu transporte com antecedência significa rota planejada e um motorista esperando por você. Só falta aproveitar.",
      faqTitle: "Perguntas frequentes",
      faqQ1: "Como solicito um orçamento?",
      faqA1: "Preencha o formulário no topo desta página ou fale conosco pelo WhatsApp informando embarque, destino, data, horário e número de passageiros. Respondemos com um orçamento personalizado e gratuito.",
      faqQ2: "E se o meu voo atrasar?",
      faqA2: "Informe o número do voo ao solicitar o orçamento. Acompanhamos sua chegada e o motorista ajusta o horário de embarque ao momento real do pouso.",
      faqQ3: "Posso fazer paradas no caminho?",
      faqA3: "Sim. Informe as paradas no campo “Paradas” do formulário e nós as incluímos no trajeto e no orçamento.",
      faqQ4: "Vocês oferecem cadeirinha infantil?",
      faqA4: "Sim, mediante solicitação. Marque “Preciso de cadeirinha infantil” no formulário e informe a idade da criança para levarmos o assento adequado.",
      reviewsTitle: "O que dizem nossos viajantes",
      ctaTitle: "Solicite seu orçamento personalizado pelo WhatsApp", ctaButton: "Conversar no WhatsApp",
      footerMenu: "Menu", carouselPrev: "Anterior", carouselNext: "Próximo", carouselGoTo: "Ir para a posição {n} de {total}",
      carouselPause: "Pausar depoimentos", carouselPlay: "Reproduzir depoimentos"
    },
    es: {
      safetyTitle1: "Viaja seguro,", safetyTitle2: "disfruta sin preocupaciones", safetyCta: "Planifica tu traslado",
      safetyText: "Reservar tu traslado con antelación significa una ruta planificada y un conductor esperándote. Solo queda disfrutar.",
      faqTitle: "Preguntas frecuentes",
      faqQ1: "¿Cómo solicito un presupuesto?",
      faqA1: "Completa el formulario al inicio de esta página o escríbenos por WhatsApp con el punto de recogida, destino, fecha, hora y número de pasajeros. Te respondemos con un presupuesto personalizado y gratuito.",
      faqQ2: "¿Qué pasa si mi vuelo se retrasa?",
      faqA2: "Indica tu número de vuelo al solicitar el presupuesto. Seguimos tu llegada y el conductor ajusta la hora de recogida al momento real del aterrizaje.",
      faqQ3: "¿Puedo hacer paradas en el camino?",
      faqA3: "Sí. Indica tus paradas en el campo “Paradas” del formulario y las incluimos en la ruta y en el presupuesto.",
      faqQ4: "¿Ofrecen sillas infantiles para el coche?",
      faqA4: "Sí, bajo solicitud. Marca “Necesito una silla infantil” en el formulario e indícanos la edad del niño para llevar la silla adecuada.",
      reviewsTitle: "Lo que dicen nuestros viajeros",
      ctaTitle: "Solicita tu presupuesto personalizado por WhatsApp", ctaButton: "Chatear por WhatsApp",
      footerMenu: "Menú", carouselPrev: "Anterior", carouselNext: "Siguiente", carouselGoTo: "Ir a la posición {n} de {total}",
      carouselPause: "Pausar el carrusel", carouselPlay: "Reproducir el carrusel"
    },
    fr: {
      safetyTitle1: "Voyagez en sécurité,", safetyTitle2: "profitez librement", safetyCta: "Planifiez votre trajet",
      safetyText: "Réserver votre trajet à l'avance, c'est un itinéraire planifié et un chauffeur qui vous attend. Il ne reste plus qu'à profiter.",
      faqTitle: "Questions fréquentes",
      faqQ1: "Comment demander un devis ?",
      faqA1: "Remplissez le formulaire en haut de cette page ou écrivez-nous sur WhatsApp en indiquant le lieu de prise en charge, la destination, la date, l'heure et le nombre de passagers. Nous vous répondons avec un devis personnalisé et gratuit.",
      faqQ2: "Que se passe-t-il si mon vol est retardé ?",
      faqA2: "Indiquez votre numéro de vol lors de votre demande de devis. Nous suivons votre arrivée et votre chauffeur adapte l'heure de prise en charge à votre atterrissage réel.",
      faqQ3: "Puis-je faire des arrêts en chemin ?",
      faqA3: "Oui. Indiquez vos arrêts dans le champ « Arrêts » du formulaire et nous les intégrons à l'itinéraire et au devis.",
      faqQ4: "Proposez-vous des sièges enfant ?",
      faqA4: "Oui, sur demande. Cochez « J'ai besoin d'un siège enfant » dans le formulaire et indiquez-nous l'âge de l'enfant pour que nous prévoyions le bon siège.",
      reviewsTitle: "Ce que disent nos voyageurs",
      ctaTitle: "Demandez votre devis personnalisé sur WhatsApp", ctaButton: "Discuter sur WhatsApp",
      footerMenu: "Menu", carouselPrev: "Précédent", carouselNext: "Suivant", carouselGoTo: "Aller à la position {n} sur {total}",
      carouselPause: "Mettre le carrousel en pause", carouselPlay: "Lancer le carrousel"
    }
  };
  Object.keys(sectionTranslations).forEach((lang) => Object.assign(translations[lang], sectionTranslations[lang]));

  const t = (key) => translations[currentLanguage][key];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");
  const whatsappUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

  /* ===== Fotos: placeholder enquanto o arquivo não existir ===== */
  document.querySelectorAll(".media img").forEach((img) => {
    const media = img.closest(".media");
    img.addEventListener("error", () => media.classList.add("is-missing"));
    img.addEventListener("load", () => media.classList.remove("is-missing"));
    if (img.complete && img.naturalWidth === 0) media.classList.add("is-missing");
  });

  /* ===== Links do WhatsApp ===== */
  document.querySelectorAll("[data-whatsapp]").forEach((link) => { link.href = whatsappUrl(); });

  /* ===== "Plan your ride": leva ao formulário do hero ===== */
  const quoteForm = document.getElementById("quoteForm");

  function goToQuote() {
    quoteForm.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    const pickupField = document.getElementById("pickup");
    // Foca o primeiro campo que ainda falta preencher
    (pickupField.value ? document.getElementById("date") : pickupField).focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-quote-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      goToQuote();
    });
  });

  /* ===== Carrossel (Reviews) =====
     Rolagem nativa com scroll-snap (swipe, trackpad e teclado funcionam sozinhos);
     o JS só cuida das setas, das bolinhas e da passagem automática.
     Avança um card por vez. data-autoplay="5000" = ms em cada card. */
  class Carousel {
    constructor(root) {
      this.root = root;
      this.track = root.querySelector(".carousel-track");
      this.slides = [...this.track.children];
      this.prev = root.querySelector('[data-dir="-1"]');
      this.next = root.querySelector('[data-dir="1"]');
      this.dotsBox = root.querySelector(".carousel-dots");
      this.toggle = root.querySelector(".carousel-toggle");
      this.index = 0;
      this.positions = 0;
      this.delay = Number(root.dataset.autoplay) || 0;
      this.pauses = new Set(); // motivos ativos para segurar o autoplay
      if (this.delay) this.setupAutoplay();
      else this.toggle?.remove();

      this.prev.addEventListener("click", () => this.goTo(this.index - 1));
      this.next.addEventListener("click", () => this.goTo(this.index + 1));

      let frame;
      this.track.addEventListener("scroll", () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => this.sync());
      }, { passive: true });

      new ResizeObserver(() => this.layout()).observe(this.track);
    }

    get gap() { return parseFloat(getComputedStyle(this.track).columnGap) || 0; }
    get step() { return this.slides[0].getBoundingClientRect().width + this.gap; }

    layout() {
      const visible = Math.max(1, Math.round((this.track.clientWidth + this.gap) / this.step));
      const positions = Math.max(1, this.slides.length - visible + 1);
      if (positions !== this.positions) {
        this.positions = positions;
        this.renderDots();
        this.restartAutoplay();
      }
      this.sync();
    }

    /* Pausa enquanto o visitante lê ou interage, e quando ninguém está vendo:
       mouse em cima, foco pelo teclado, dedo na tela, seção fora da tela ou
       aba em segundo plano. O botão pausar/continuar dá o controle ao visitante
       (WCAG 2.2.2); com "reduzir movimento" no sistema, começa pausado. */
    setupAutoplay() {
      const hold = (reason, on) => {
        if (on) this.pauses.add(reason);
        else this.pauses.delete(reason);
        this.restartAutoplay();
      };

      this.root.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && hold("hover", true));
      this.root.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && hold("hover", false));

      this.track.addEventListener("touchstart", () => hold("touch", true), { passive: true });
      ["touchend", "touchcancel"].forEach((type) => this.track.addEventListener(type, () => hold("touch", false), { passive: true }));

      // Só foco de teclado: o clique do mouse numa seta não deve parar o carrossel para sempre
      this.root.addEventListener("focusin", (e) => hold("focus", e.target !== this.toggle && e.target.matches(":focus-visible")));
      this.root.addEventListener("focusout", (e) => !this.root.contains(e.relatedTarget) && hold("focus", false));

      document.addEventListener("visibilitychange", () => hold("hidden", document.hidden));

      this.pauses.add("offscreen");
      new IntersectionObserver(([entry]) => hold("offscreen", !entry.isIntersecting), { threshold: 0.35 }).observe(this.root);

      this.toggle.addEventListener("click", () => this.setUserPaused(!this.pauses.has("user")));
      this.setUserPaused(reducedMotion.matches);
      reducedMotion.addEventListener("change", () => this.setUserPaused(reducedMotion.matches));
    }

    setUserPaused(paused) {
      if (paused) this.pauses.add("user");
      else this.pauses.delete("user");
      this.toggle.querySelector("use").setAttribute("href", paused ? "#i-play" : "#i-pause");
      this.labelToggle();
      // Leitor de tela: anuncia o card novo só quando a troca é feita pelo visitante
      this.track.setAttribute("aria-live", paused ? "polite" : "off");
      this.restartAutoplay();
    }

    labelToggle() {
      if (this.toggle) this.toggle.setAttribute("aria-label", t(this.pauses.has("user") ? "carouselPlay" : "carouselPause"));
    }

    // Reinicia a contagem: cada card fica o tempo cheio, inclusive depois de navegação manual
    restartAutoplay() {
      clearTimeout(this.timer);
      if (!this.delay || this.pauses.size || this.positions <= 1) return;
      this.timer = setTimeout(() => {
        this.goTo(this.index + 1 < this.positions ? this.index + 1 : 0); // no último, volta ao primeiro
        this.restartAutoplay();
      }, this.delay);
    }

    renderDots() {
      const dots = Array.from({ length: this.positions }, (_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.addEventListener("click", () => this.goTo(i));
        return dot;
      });
      this.dotsBox.replaceChildren(...dots);
      this.root.classList.toggle("is-static", this.positions <= 1);
      this.labelDots();
    }

    labelDots() {
      [...this.dotsBox.children].forEach((dot, i) => {
        dot.setAttribute("aria-label", t("carouselGoTo").replace("{n}", i + 1).replace("{total}", this.positions));
      });
    }

    sync() {
      const { scrollLeft, scrollWidth, clientWidth } = this.track;
      const atEnd = scrollLeft >= scrollWidth - clientWidth - 2;
      const index = atEnd ? this.positions - 1 : Math.round(scrollLeft / this.step);
      const previous = this.index;
      this.index = Math.min(Math.max(index, 0), this.positions - 1);
      if (this.index !== previous) this.restartAutoplay();

      [...this.dotsBox.children].forEach((dot, i) => {
        if (i === this.index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      this.prev.disabled = this.index === 0;
      this.next.disabled = this.index === this.positions - 1;
    }

    goTo(i) {
      const target = Math.min(Math.max(i, 0), this.positions - 1);
      this.track.scrollTo({ left: target * this.step, behavior: scrollBehavior() });
    }
  }

  const carousels = [...document.querySelectorAll("[data-carousel]")].map((root) => new Carousel(root));

  /* ===== Botão flutuante do WhatsApp: some no hero, no CTA e no rodapé ===== */
  const floatButton = document.querySelector(".wa-float");
  const inView = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => (entry.isIntersecting ? inView.add(entry.target) : inView.delete(entry.target)));
    floatButton.classList.toggle("is-visible", inView.size === 0);
  });
  [".hero", "#contact", ".site-footer"].forEach((selector) => observer.observe(document.querySelector(selector)));

  /* ===== Ano do rodapé ===== */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ===== Troca de idioma: complementa o setLanguage() de script.js ===== */
  function applySectionLanguage() {
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    carousels.forEach((carousel) => { carousel.labelDots(); carousel.labelToggle(); });
  }
  // Registrado depois do listener de script.js, então roda com currentLanguage já atualizado
  document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", applySectionLanguage));
  applySectionLanguage();
})();
