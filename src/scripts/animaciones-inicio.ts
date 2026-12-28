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
      novedades(ancha);
      productos();
      ubicacion();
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
