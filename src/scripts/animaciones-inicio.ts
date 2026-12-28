import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Animaciones del Inicio. Solo se cargan si la persona no pidió "reducir movimiento".
 *  Los ScrollTrigger se crean en el orden de la página. */
export async function iniciar() {
  await document.fonts.ready; // SplitText mide el texto: tiene que estar la Poppins
  portada();
  gsap.matchMedia().add(
    { movimiento: '(prefers-reduced-motion: no-preference)', ancha: '(min-width: 64rem)' },
    (ctx) => {
      const { movimiento, ancha } = ctx.conditions as { movimiento: boolean; ancha: boolean };
      if (!movimiento) return;
      salidaPortada(ancha);
      nosotros();
      const limpiar = recorrido(ancha);
      novedades(ancha);
      productos();
      ubicacion();
      return limpiar;
    },
  );
}

/** Entrada: el título sube por palabras y "descansás." se hunde y se acomoda. Una sola vez. */
function portada() {
  const h1 = document.querySelector<HTMLElement>('#t-portada')!;
  const em = h1.querySelector('em')!;
  const palabras = SplitText.create(h1, { type: 'words', mask: 'words', wordsClass: 'palabra', ignore: 'em', aria: 'none' });
  const letras = SplitText.create(em, { type: 'chars', aria: 'none' });
  document.documentElement.classList.add('anima-lista');

  gsap.timeline({ onComplete: () => { letras.revert(); palabras.revert(); } })
    .from('.portada .etiqueta', { autoAlpha: 0, x: -24, duration: 0.6, ease: 'power3.out' }, 0.1)
    .from(palabras.words, { yPercent: 115, duration: 0.9, stagger: 0.09, ease: 'expo.out' }, 0.15)
    .from(letras.chars, { autoAlpha: 0, duration: 0.25, stagger: 0.04 }, 0.6)
    .from(letras.chars, { yPercent: -45, duration: 1.3, stagger: 0.04, ease: 'elastic.out(1, 0.55)' }, 0.6)
    .from('.portada .bajada', { autoAlpha: 0, y: 20, duration: 0.7, ease: 'power3.out' }, 0.9)
    .from('.portada .botones', { autoAlpha: 0, y: 20, duration: 0.7, ease: 'power3.out' }, 1.05);
}

/** Al bajar, el video se achica dentro de un marco redondeado y el texto queda un poco atrás. */
function salidaPortada(ancha: boolean) {
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.portada', start: 'top top+=68', end: 'bottom top+=68', scrub: true } })
    .fromTo('.portada', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: ancha ? 'inset(0% 5% 5% 5% round 28px)' : 'inset(0% 4% 3% 4% round 18px)' }, 0)
    .fromTo('.portada-foto', { scale: 1 }, { scale: 1.12 }, 0)
    .to('.portada-texto', { y: ancha ? 110 : 50 }, 0);
}

/** El título se va llenando de color a medida que se lee. */
function nosotros() {
  const { words } = SplitText.create('#t-nosotros', { type: 'words' });
  gsap.fromTo(words, { opacity: 0.18 }, {
    opacity: 1,
    stagger: 0.12,
    ease: 'none',
    scrollTrigger: { trigger: '#t-nosotros', start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
  });
}

/** El carril de fotos avanza y la aguja va cosiendo. En escritorio manda el scroll de la página; en celular, el dedo. */
function recorrido(ancha: boolean) {
  const seccion = document.querySelector<HTMLElement>('[data-recorrido]')!;
  const uno = <T extends Element>(s: string) => seccion.querySelector<T & HTMLElement>(s)!;
  const quieto = uno('[data-quieto]');
  const ventana = uno('[data-ventana]');
  const carril = uno('[data-carril]');
  const costura = uno('[data-costura]');
  const hilo = uno<SVGElement>('[data-hilo]');
  const trazo = hilo.querySelector('path')!;
  const aguja = uno<SVGElement>('[data-aguja]');
  const fotos = gsap.utils.toArray<HTMLElement>('.paso:not(.final) .foto img', seccion);

  const ONDA = 150;
  let largo = 0, medio = 0, alto = 0, desde = 0, hasta = 0;
  const y = (x: number) => medio + alto * Math.sin(x / ONDA);
  const medir = () => {
    largo = carril.scrollWidth;
    medio = costura.clientHeight / 2;
    alto = costura.clientHeight * 0.2;
    const margen = parseFloat(getComputedStyle(carril).paddingInlineStart);
    // Arranca con unas puntadas ya dadas y termina justo debajo del sillón
    desde = margen + window.innerWidth * 0.12;
    hasta = largo - margen - 72;
    let d = `M0 ${y(0).toFixed(1)}`;
    for (let x = 12; x <= largo; x += 12) d += `L${x} ${y(x).toFixed(1)}`;
    trazo.setAttribute('d', d);
  };
  const moverAguja = gsap.quickSetter(aguja, 'css') as (v: gsap.TweenVars) => void;
  const coser = (p: number) => {
    const x = desde + (hasta - desde) * p;
    hilo.style.clipPath = `inset(0 ${largo - x}px 0 0)`;
    moverAguja({ x, y: y(x), rotation: (Math.atan((alto / ONDA) * Math.cos(x / ONDA)) * 180) / Math.PI });
  };

  gsap.set(aguja, { autoAlpha: 1 });
  medir();
  coser(0);

  if (!ancha) {
    const alDeslizar = () => coser(ventana.scrollLeft / Math.max(1, ventana.scrollWidth - ventana.clientWidth));
    const alMedir = () => { medir(); alDeslizar(); };
    ventana.addEventListener('scroll', alDeslizar, { passive: true });
    ScrollTrigger.addEventListener('refresh', alMedir);
    alMedir();
    return () => {
      ventana.removeEventListener('scroll', alDeslizar);
      ScrollTrigger.removeEventListener('refresh', alMedir);
      hilo.style.clipPath = '';
    };
  }

  seccion.classList.add('andando');
  ventana.scrollLeft = 0;
  ventana.removeAttribute('tabindex'); // ya no es un carril que se deslice con el teclado
  const distancia = () => Math.max(0, carril.scrollWidth - document.documentElement.clientWidth);
  const PAUSA = 0.1; // al final el sillón se queda un momento antes de seguir bajando
  const tramo = () => distancia() * (1 + PAUSA);
  const estirar = () => { seccion.style.blockSize = `${quieto.offsetHeight + tramo()}px`; };
  estirar();
  ScrollTrigger.addEventListener('refreshInit', estirar);

  const avance = { p: 0 };
  const tl = gsap.timeline({
    defaults: { ease: 'none', duration: 1 },
    scrollTrigger: {
      trigger: seccion,
      start: 'top top+=68',
      end: () => `+=${tramo()}`,
      scrub: 0.5,
      invalidateOnRefresh: true,
      onRefresh: () => { medir(); coser(avance.p); },
    },
  });
  tl.to(carril, { x: () => -distancia() }, 0)
    .to(avance, { p: 1, onUpdate: () => coser(avance.p) }, 0)
    .fromTo(fotos, { scale: 1.14, xPercent: -5 }, { scale: 1.14, xPercent: 5 }, 0)
    .from('[data-sillon] img', { y: -46, autoAlpha: 0, duration: 0.2, ease: 'power2.out' }, 0.7)
    .to({}, { duration: PAUSA }, 1);

  // Si se llega al link con el teclado, la página baja hasta el final del recorrido
  const alFoco = () => window.scrollTo({ top: tl.scrollTrigger!.end, behavior: 'instant' });
  const link = seccion.querySelector('.final a')!;
  link.addEventListener('focus', alFoco);

  return () => {
    link.removeEventListener('focus', alFoco);
    ScrollTrigger.removeEventListener('refreshInit', estirar);
    seccion.classList.remove('andando');
    seccion.style.blockSize = '';
    hilo.style.clipPath = '';
    ventana.setAttribute('tabindex', '0');
  };
}

const alEntrar = (trigger: string, start = 'top 78%') => ({ trigger, start, once: true });

function novedades(ancha: boolean) {
  gsap.timeline({ scrollTrigger: alEntrar('.novedades', 'top 70%') })
    .from('#t-novedades', { autoAlpha: 0, y: 30, duration: 0.7, ease: 'power3.out' })
    .from('.novedades .pista', { x: ancha ? 220 : 80, autoAlpha: 0, duration: 1, ease: 'expo.out', clearProps: 'transform,opacity,visibility' }, 0.1);
}

/** Las dos categorías se destapan como al correr una funda; la foto se acomoda adentro. */
function productos() {
  const titulo = SplitText.create('#t-productos', { type: 'words', mask: 'words', wordsClass: 'palabra' });
  gsap.from(titulo.words, { yPercent: 115, duration: 0.8, stagger: 0.08, ease: 'expo.out', scrollTrigger: alEntrar('#t-productos', 'top 88%'), onComplete: () => titulo.revert() });
  gsap.timeline({ scrollTrigger: alEntrar('.categorias') })
    .fromTo('.categorias a', { clipPath: 'inset(0% 100% 0% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.1, stagger: 0.18, ease: 'expo.inOut', clearProps: 'clipPath' })
    .from('.categorias img', { scale: 1.18, duration: 1.5, stagger: 0.18, ease: 'power3.out' }, 0.25);
}

/** "acá." cae como el marcador en el mapa. */
function ubicacion() {
  gsap.set('#t-ubicacion em', { display: 'inline-block' });
  gsap.from('#t-ubicacion em', { y: -60, autoAlpha: 0, duration: 0.9, ease: 'bounce.out', scrollTrigger: alEntrar('.ubicacion', 'top 75%') });
}
