import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Animaciones de todas las páginas menos el Inicio (ese tiene las suyas en animaciones-inicio.ts).
 *  Todas pasan una sola vez y se enganchan a las clases que ya existen: una página nueva las toma sola.
 *  Solo se cargan si la persona no pidió "reducir movimiento" (ver Base.astro). */
export async function iniciar() {
  await document.fonts.ready; // SplitText mide el texto: tiene que estar la Poppins
  entrada();
  document.documentElement.classList.add('anima-lista');
  numeros();
  titulos();
  filas();
  tarjetas();
  fotosQueSeDestapan();
  colchon();
}

const todos = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, document.querySelector('main'));
const LIMPIO = 'transform,opacity,visibility,clipPath';

/** La foto se destapa como al correr una funda y se acomoda adentro. */
function destapar(caja: Element, desdeLaDerecha = false) {
  const tl = gsap.timeline().fromTo(caja,
    { clipPath: desdeLaDerecha ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', clearProps: 'clipPath' }, 0);
  const foto = caja.querySelector('img');
  if (foto) tl.from(foto, { scale: 1.15, duration: 1.4, ease: 'power3.out', clearProps: 'transform' }, 0.25);
  return tl;
}

function subirPalabras(titulo: HTMLElement, vars: gsap.TweenVars = {}) {
  const corte = SplitText.create(titulo, { type: 'words', mask: 'words', wordsClass: 'palabra', aria: 'none' });
  return gsap.from(corte.words, { yPercent: 115, duration: 0.85, stagger: 0.07, ease: 'expo.out', onComplete: () => corte.revert(), ...vars });
}

/** Lo que se ve al abrir la página: título, textos y foto principal. */
function entrada() {
  const h1 = document.querySelector<HTMLElement>('main h1');
  if (!h1) return;
  const tl = gsap.timeline();

  const caida = h1.closest('.ubicacion') && h1.querySelector('em');
  if (caida) {
    // Contacto: "acá." cae como el marcador en el mapa
    tl.from(h1, { autoAlpha: 0, x: -30, duration: 0.7, ease: 'power3.out', clearProps: LIMPIO }, 0.1)
      .from(caida, { y: -70, autoAlpha: 0, duration: 0.9, ease: 'bounce.out', clearProps: LIMPIO }, 0.45)
      .from('.ubicacion .intro, .ubicacion .datos > div', { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', clearProps: LIMPIO }, 0.6);
    return;
  }

  tl.add(subirPalabras(h1), 0.1);
  const hermanos = [...h1.parentElement!.children].filter((e) => e !== h1 && !e.matches('.categorias, .grupo'));
  const antes = hermanos.filter((e) => e.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING);
  const despues = hermanos.filter((e) => !antes.includes(e));
  if (antes.length) tl.from(antes, { x: -24, autoAlpha: 0, duration: 0.6, ease: 'power3.out', clearProps: LIMPIO }, 0.05);
  if (despues.length) tl.from(despues, { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: LIMPIO }, 0.4);

  todos('.encabezado .visual, .ficha .principal, .nota .foto').forEach((f) => tl.add(destapar(f), 0.1));
  const categorias = todos('.categorias a');
  categorias.forEach((c, i) => tl.add(destapar(c), 0.2 + i * 0.15));

  // El isologo se arma bloque por bloque y termina tal cual es
  const bloques = todos('.encabezado .isologo path');
  if (bloques.length) {
    tl.from(bloques, { autoAlpha: 0, scale: 0.4, y: -30, transformOrigin: '50% 50%', duration: 0.7, stagger: { each: 0.06, from: 'end' }, ease: 'back.out(1.4)', clearProps: 'all' }, 0.25);
  }
}

/** Empresa: los números cuentan hasta su valor. Los que no son número ("Propio") quedan como están. */
function numeros() {
  todos('.numero dd').forEach((dd) => {
    const final = dd.textContent!.trim();
    const [, cifra, resto] = final.match(/^([\d.]+)(.*)$/) ?? [];
    if (!cifra) return;
    const cuenta = { n: 0 };
    const pintar = () => { dd.textContent = Math.round(cuenta.n).toLocaleString('es-AR', { useGrouping: 'always' } as Intl.NumberFormatOptions) + resto; };
    gsap.to(cuenta, {
      n: Number(cifra.replaceAll('.', '')),
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: dd, start: 'top 88%', once: true },
      onStart: pintar,
      onUpdate: pintar,
      onComplete: () => { dd.textContent = final; },
    });
  });
}

function titulos() {
  todos('.encabezado-seccion h2, h2.encabezado-seccion, h2.titulo-editorial, .grupo > h2, .lateral h2').forEach((h2) =>
    subirPalabras(h2, { scrollTrigger: { trigger: h2, start: 'top 88%', once: true } }));
}

/** Living: la foto se destapa desde su lado y los datos suben. */
function filas() {
  todos('.fila').forEach((fila) => {
    const info = fila.querySelector('.info');
    const tl = gsap.timeline({ scrollTrigger: { trigger: fila, start: 'top 75%', once: true } })
      .add(destapar(fila.querySelector('.principal')!, fila.classList.contains('fila--invertida')), 0);
    if (info) tl.from([...info.children], { y: 26, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: LIMPIO }, 0.35);
  });
}

/** Tarjetas y listas: suben juntas las que entran a la vez. */
function tarjetas() {
  const items = todos('.tarjeta, .novedad, .valores li, .areas li, .extra, .mision-textos > div, .nota .cuerpo');
  if (!items.length) return;
  gsap.set(items, { y: 36, autoAlpha: 0 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (grupo) => gsap.to(grupo, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: LIMPIO }),
  });
}

function fotosQueSeDestapan() {
  const fotos = todos('.galeria figure, .ficha .galeria .bloque-foto');
  if (!fotos.length) return;
  gsap.set(fotos, { clipPath: 'inset(0% 100% 0% 0%)' });
  ScrollTrigger.batch(fotos, {
    // La caja tapada sigue ocupando su lugar, así que sirve de referencia
    start: 'top 85%',
    once: true,
    onEnter: (grupo) => grupo.forEach((f, i) => gsap.delayedCall(i * 0.12, () => destapar(f))),
  });
}

/** Colchones: llega cerrado y se abre en capas al verlo (las transiciones son las de ColchonPorDentro.astro). */
function colchon() {
  const seccion = document.querySelector('[data-colchon]');
  if (!seccion) return;
  seccion.setAttribute('data-cerrado', '');
  ScrollTrigger.create({
    trigger: seccion.querySelector('.visual'),
    start: 'top 45%',
    once: true,
    onEnter: () => {
      // Si ya eligieron una capa, manda esa
      if (seccion.querySelector('[data-ir="0"]')?.getAttribute('aria-pressed') === 'true') seccion.removeAttribute('data-cerrado');
    },
  });
}
