import { site } from "@/data/site";
import { BrandTree } from "./BrandTree";
import { IntroSkip } from "./IntroSkip";

/**
 * Introducción: «Lo que el árbol tiene de florido vive de lo que tiene sepultado».
 *
 * La pantalla se divide en dos por una línea de suelo: arriba el papel, abajo el subsuelo.
 *  1. Se traza el suelo.
 *  2. En el subsuelo emergen los motivos de consulta (lo que cada persona trae).
 *  3. Las raíces del árbol de marca bajan y los absorben; el tronco y la copa suben.
 *  4. Brotan las hojas sobre un halo aqua.
 *  5. Aparecen el nombre, la profesión y las modalidades de atención.
 *  6. El suelo se abre (arriba sube, abajo baja) y descubre la web, que se arma a continuación.
 *
 * - Funciona solo con CSS (sin JavaScript también termina y desaparece).
 * - Se muestra una vez por sesión y nunca con "reducir movimiento" (script en <head>).
 * - Dura ~5 s y se puede saltar (botón, clic o Escape).
 */

/** Motivos de consulta. x: % del ancho; y: % de la altura del subsuelo. wide: solo en pantallas anchas. */
const REASONS: { t: string; x: number; y: number; wide?: boolean }[] = [
  { t: "ansiedad", x: 20, y: 20 },
  { t: "vínculos", x: 79, y: 16 },
  { t: "duelos", x: 31, y: 50 },
  { t: "estrés", x: 72, y: 46 },
  { t: "autoestima", x: 22, y: 80 },
  { t: "crisis", x: 80, y: 76 },
  { t: "angustia", x: 9, y: 46, wide: true },
  { t: "cambios", x: 91, y: 40, wide: true },
  { t: "lo que todavía no tiene palabras", x: 54, y: 90, wide: true },
];

export function Intro() {
  return (
    <>
      <div className="intro" aria-hidden="true">
        {/* Subsuelo y superficie: las dos mitades que se abren al final */}
        <div className="intro-sky">
          <span className="intro-halo" style={{ borderRadius: "var(--radius-organic)" }} />
        </div>
        <div className="intro-soil">
          <span className="intro-ground" />
          {REASONS.map((r, i) => (
            <span
              key={r.t}
              className={`intro-reason${r.wide ? " intro-reason-wide" : ""}`}
              style={{ ["--x" as string]: r.x, ["--y" as string]: r.y, ["--k" as string]: i }}
            >
              {r.t}
            </span>
          ))}
        </div>

        {/* Escena: árbol, halo y firma */}
        <div className="intro-stage">
          <BrandTree animate="intro" className="intro-tree" ground="transparent" />
          <div className="intro-sign">
            <p className="intro-name font-display font-semibold">{site.person.name}</p>
            <p className="intro-role">
              Psicólogo · {site.person.license}
            </p>
            <p className="intro-services font-display italic">
              Psicoterapia para adultos, presencial en Córdoba y online en español
            </p>
          </div>
        </div>
      </div>
      <IntroSkip />
    </>
  );
}
