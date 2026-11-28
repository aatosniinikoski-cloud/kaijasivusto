import "@fontsource/spectral/latin-400.css";
import "@fontsource/spectral/latin-400-italic.css";
import "@fontsource/spectral/latin-500.css";
import "@fontsource/atkinson-hyperlegible/latin-400.css";
import "@fontsource/atkinson-hyperlegible/latin-700.css";
import "./styles.css";

document.documentElement.classList.add("js");

/* ---------- Mobiilivalikko ---------- */
function setupMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  if (!toggle || !menu) return;

  const mobile = window.matchMedia("(max-width: 899px)");

  const setOpen = (open: boolean, returnFocus = false): void => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    if (!open && returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target as Node;
    if (mobile.matches && !menu.contains(target) && !toggle.contains(target)) setOpen(false);
  });

  mobile.addEventListener("change", () => setOpen(false));
}

/* ---------- Ylätunnisteen alareuna vierittäessä ---------- */
function setupHeader(): void {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  const update = (): void => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Tarinan maltillinen ilmestyminen ---------- */
function setupReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );
  items.forEach((el) => observer.observe(el));

  // Varmistus: jos jokin jää havaitsematta (esim. tulostus, ankkurihyppy), sisältö ei saa jäädä piiloon.
  window.setTimeout(() => {
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) el.classList.add("is-visible");
    });
  }, 1500);
  window.addEventListener("beforeprint", () => items.forEach((el) => el.classList.add("is-visible")));
}

/* ---------- Ajanvarauspyyntö (esittelyversio: ei lähetä eikä tallenna) ---------- */
type FieldName = "nimi" | "puhelin" | "sahkoposti" | "palvelu";

function setupForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-booking-form]");
  const status = document.querySelector<HTMLElement>("[data-form-status]");
  if (!form || !status) return;

  const field = (name: FieldName): HTMLInputElement | HTMLSelectElement =>
    form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;

  const validators: Record<FieldName, (value: string) => string> = {
    nimi: (v) => (v.trim().length >= 2 ? "" : "Kirjoita nimesi."),
    puhelin: (v) => {
      const digits = v.replace(/[\s()-]/g, "");
      if (!digits) return "Kirjoita puhelinnumero, jotta voin ottaa sinuun yhteyttä.";
      return /^\+?\d{6,15}$/.test(digits) ? "" : "Tarkista puhelinnumero. Esimerkiksi 040 123 4567.";
    },
    sahkoposti: (v) => {
      if (!v.trim()) return "";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Tarkista sähköpostiosoite tai jätä kenttä tyhjäksi.";
    },
    palvelu: (v) => (v ? "" : "Valitse palvelu. Jos et ole varma, valitse viimeinen vaihtoehto."),
  };

  const showError = (name: FieldName, message: string): void => {
    const input = field(name);
    const error = document.getElementById(`${name}-virhe`);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
  };

  const validate = (name: FieldName): boolean => {
    const message = validators[name](field(name).value);
    showError(name, message);
    return !message;
  };

  (Object.keys(validators) as FieldName[]).forEach((name) => {
    const input = field(name);
    input.addEventListener("blur", (event) => {
      // Jos fokus siirtyy lähetyspainikkeeseen, lähetys tarkistaa kaiken. Muuten virheteksti siirtäisi
      // painiketta kesken klikkauksen ja klikkaus menisi ohi.
      if (((event as FocusEvent).relatedTarget as HTMLElement | null)?.matches('button[type="submit"]')) return;
      if (input.value || input.getAttribute("aria-invalid") === "true") validate(name);
    });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validate(name);
    });
  });

  // "Pyydä aikaa yksilöfysioterapiaan" -linkki valitsee palvelun valmiiksi.
  document.querySelectorAll<HTMLAnchorElement>("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const select = field("palvelu") as HTMLSelectElement;
      select.value = link.dataset.service ?? "";
      validate("palvelu");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const names = Object.keys(validators) as FieldName[];
    const invalid = names.filter((name) => !validate(name));

    status.hidden = false;
    if (invalid.length) {
      status.dataset.kind = "error";
      status.innerHTML = `<p>Tarkista ${invalid.length === 1 ? "merkitty kenttä" : "merkityt kentät"}.</p>`;
      field(invalid[0]).focus();
      return;
    }

    status.dataset.kind = "demo";
    status.innerHTML =
      "<p><strong>Tiedot ovat kunnossa, mutta pyyntöä ei lähetetty.</strong></p>" +
      "<p>Tämä on sivuston esittelyversio. Lomake ei lähetä eikä tallenna tietoja, joten Kaija ei saa tätä pyyntöä.</p>";
  });
}


/* ---------- Sukupolvilinjan palava kipinä ----------
   Yksi kierros kestää 10 s: kipinä kulkee viivan päästä päähän (7 s), pisteet syttyvät sitä mukaa,
   kun kipinä saavuttaa ne, hehku pysyy hetken ja hiipuu, ja kierros alkaa alusta.
   Vähennetyllä liikkeellä näytetään pysähtynyt lopputila. Ilman JavaScriptiä linja on staattinen. */
function setupLineage(): void {
  const wrap = document.querySelector<HTMLElement>("[data-lineage]");
  if (!wrap) return;
  const track = wrap.querySelector<HTMLElement>(".lineage__track");
  const fuse = wrap.querySelector<HTMLElement>("[data-fuse]");
  const spark = wrap.querySelector<HTMLElement>("[data-spark]");
  const dots = Array.from(wrap.querySelectorAll<HTMLElement>("[data-dot]"));
  if (!track || !fuse || !spark || dots.length === 0) return;

  const DURATION = 10000;
  const TRAVEL_END = 0.7;  // kipinä on perillä 7 s kohdalla
  const FADE_START = 0.86; // hehku alkaa hiipua 8,6 s kohdalla
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopQuery = window.matchMedia("(min-width: 900px)");
  let animations: Animation[] = [];

  const unlit = (dot: HTMLElement): Keyframe => ({
    backgroundColor: getComputedStyle(dot).backgroundColor,
    boxShadow: "0 0 0 0 rgba(227, 162, 79, 0), 0 0 0 0 rgba(214, 120, 52, 0)",
  });
  const lit: Keyframe = {
    backgroundColor: "#f0b25e",
    boxShadow: "0 0 8px 3px rgba(255, 196, 110, 0.85), 0 0 22px 8px rgba(214, 120, 52, 0.35)",
  };

  const clear = (): void => {
    animations.forEach((a) => a.cancel());
    animations = [];
    wrap.classList.remove("is-static");
  };

  const build = (): void => {
    clear();
    const horizontal = desktopQuery.matches;
    const box = wrap.getBoundingClientRect();
    const centers = dots.map((d) => {
      const r = d.getBoundingClientRect();
      return horizontal ? r.left + r.width / 2 - box.left : r.top + r.height / 2 - box.top;
    });
    const start = centers[0];
    const end = horizontal ? box.width : centers[centers.length - 1];
    const length = Math.max(1, end - start);

    // Pystysuunnassa pohjaviiva ulottuu täsmälleen viimeiseen pisteeseen.
    if (!horizontal) {
      track.style.top = `${start}px`;
      track.style.bottom = "auto";
      track.style.height = `${length}px`;
    } else {
      track.style.removeProperty("top");
      track.style.removeProperty("bottom");
      track.style.removeProperty("height");
    }

    if (reduceQuery.matches) {
      wrap.classList.add("is-static");
      return;
    }

    const axis = horizontal ? "X" : "Y";
    const sparkStart = horizontal ? `translate(${start}px, 0)` : "translate(0, 0)";
    const sparkEnd = horizontal ? `translate(${end}px, 0)` : `translate(0, ${length}px)`;
    const timing: KeyframeAnimationOptions = { duration: DURATION, iterations: Infinity };

    spark.style.left = horizontal ? "-4px" : "";
    spark.style.top = horizontal ? "" : `${start - 4}px`;

    animations.push(
      spark.animate(
        [
          { transform: sparkStart, opacity: 0, offset: 0 },
          { transform: sparkStart, opacity: 1, offset: 0.02 },
          { transform: sparkEnd, opacity: 1, offset: TRAVEL_END },
          { transform: sparkEnd, opacity: 0, offset: TRAVEL_END + 0.05 },
          { transform: sparkEnd, opacity: 0, offset: 1 },
        ],
        { ...timing, easing: "linear" },
      ),
      fuse.animate(
        [
          { transform: `scale${axis}(0)`, opacity: 1, offset: 0 },
          { transform: `scale${axis}(1)`, opacity: 1, offset: TRAVEL_END },
          { transform: `scale${axis}(1)`, opacity: 1, offset: FADE_START },
          { transform: `scale${axis}(1)`, opacity: 0, offset: 1 },
        ],
        { ...timing, easing: "linear" },
      ),
    );
    fuse.style.transformOrigin = horizontal ? "left center" : "center top";

    dots.forEach((dot, i) => {
      const at = Math.min(TRAVEL_END, Math.max(0.02, ((centers[i] - start) / length) * TRAVEL_END));
      const off = unlit(dot);
      animations.push(
        dot.animate(
          [
            { ...off, offset: 0 },
            { ...off, offset: at, easing: "ease-out" },
            { ...lit, offset: Math.min(at + 0.03, FADE_START) },
            { ...lit, offset: FADE_START, easing: "ease-in" },
            { ...off, offset: 1 },
          ],
          { ...timing, easing: "linear" },
        ),
      );
    });

  };

  // Säästetään tehoa, kun aloitus ei ole näkyvissä.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      animations.forEach((a) => (entry.isIntersecting ? a.play() : a.pause()));
    }).observe(wrap);
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(build, 200);
  });
  reduceQuery.addEventListener("change", build);
  document.fonts?.ready.then(build);
  build();
}

setupMenu();
setupLineage();
setupHeader();
setupReveal();
setupForm();
