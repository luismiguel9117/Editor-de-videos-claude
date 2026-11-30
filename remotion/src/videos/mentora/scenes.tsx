import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

// Anuncio de Mentora (British House International). 1080×1920, estilo "Crave" (referencias/06).
// Chat con apariencia tipo Gemini (genérico: sin nombre ni logo de Google), tipografía Lexend.

export const M = {
  indigo: "#4136f5",
  indigo2: "#6265ff",
  indigoSoft: "#9caeff",
  navy: "#120e41",
  navy2: "#201c4e",
  lima: "#e5f298",
  ink: "#151330",
  ink2: "#4f4f72",
  ink3: "#6c6c8c",
  canvas: "#f4f4fa",
  white: "#ffffff",
};
export const FONT = "Lexend, sans-serif";
for (const w of ["400", "500", "600", "700"]) {
  loadFont({ family: "Lexend", url: staticFile(`fonts/lexend/lexend-latin-${w}-normal.woff2`), weight: w });
}

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
export const A = (n: string) => staticFile(`mentora/${n}`);

// Degradado de IA (azul → violeta → rosa), estilo asistentes actuales
export const AI_GRAD = "linear-gradient(90deg, #4285f4 0%, #9b72cb 45%, #d96570 85%)";

/** Estrella de 4 puntas con degradado (ícono del asistente) */
export const Sparkle: React.FC<{ size: number; spin?: number }> = ({ size, spin = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${spin}deg)` }}>
    <defs>
      <linearGradient id="sp" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4285f4" />
        <stop offset=".55" stopColor="#9b72cb" />
        <stop offset="1" stopColor="#d96570" />
      </linearGradient>
    </defs>
    <path d="M50 0 C54 30 70 46 100 50 C70 54 54 70 50 100 C46 70 30 54 0 50 C30 46 46 30 50 0Z" fill="url(#sp)" />
  </svg>
);

/** Campo del chat con borde de brillo de colores girando */
export const ChatInput: React.FC<{ text: string; typed: number; glow: number; y: number }> = ({ text, typed, glow, y }) => {
  const f = useCurrentFrame();
  const shown = text.slice(0, typed);
  const caret = Math.floor(f / 9) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y }}>
      {/* brillo */}
      <div
        style={{
          position: "absolute",
          inset: -14,
          borderRadius: 64,
          background: `conic-gradient(from ${f * 4}deg, #4285f4, #9b72cb, #d96570, #f9ab00, #34a853, #4285f4)`,
          filter: "blur(28px)",
          opacity: 0.85 * glow,
        }}
      />
      <div
        style={{
          position: "relative",
          minHeight: 260,
          borderRadius: 52,
          background: "#fff",
          padding: "40px 44px 110px",
          boxShadow: "0 0 0 3px rgba(255,255,255,.8) inset",
          fontFamily: FONT,
          fontSize: 44,
          lineHeight: 1.35,
          color: shown ? M.ink : "#8e8ea8",
        }}
      >
        {shown || "Pregunta lo que quieras"}
        {shown && caret && <span style={{ display: "inline-block", width: 4, height: 50, marginLeft: 4, background: M.ink, verticalAlign: "-8px" }} />}
        <div style={{ position: "absolute", left: 36, bottom: 30, width: 64, height: 64, borderRadius: 32, border: "3px solid #d6d6e4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, color: M.ink2 }}>+</div>
        <div style={{ position: "absolute", right: 30, bottom: 26, width: 76, height: 76, borderRadius: 38, background: shown ? M.ink : "#e4e4ee", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

/** Cursor de macOS */
export const Cursor: React.FC<{ x: number; y: number; press?: number }> = ({ x, y, press = 0 }) => (
  <svg style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - press * 0.15})`, transformOrigin: "0 0", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.35))" }} width="64" height="76" viewBox="0 0 27 32">
    <path d="M2 2 L2 26 L8.5 20 L13 30 L17 28.5 L12.6 18.8 L21.5 18.8 Z" fill="#000" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const CONSULTA = "Estoy cansado de las clases por horas y esperar 2 a 3 años para poder certificarme. ¿Qué me recomiendas?";

// 1 · Pregunta: saludo con degradado + consulta que se teclea
export const S1Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  const typed = Math.round(interpolate(f, [24, 100], [0, CONSULTA.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 520, opacity: ease(f, 0, 16) }}>
        <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: "-0.03em", backgroundImage: AI_GRAD, WebkitBackgroundClip: "text", color: "transparent", lineHeight: 1.1 }}>
          ¿Qué necesitas?
        </div>
        <div style={{ fontSize: 46, fontWeight: 400, color: "#8e8ea8", marginTop: 26, lineHeight: 1.35 }}>
          Dime qué necesitas y encontraré una opción adecuada a ti y tu día a día.
        </div>
      </div>
      <ChatInput text={CONSULTA} typed={typed} glow={ease(f, 4, 24)} y={1040} />
    </AbsoluteFill>
  );
};

/** Tarjeta de app dentro del chat */
export const AppCard: React.FC<{ progress?: number; press?: number }> = ({ progress = -1, press = 0 }) => (
  <div style={{ marginTop: 34, borderRadius: 36, background: "#f4f4fa", padding: 30, display: "flex", alignItems: "center", gap: 28 }}>
    <Img src={A("icono-app.svg")} style={{ width: 150, height: 150, borderRadius: 34, boxShadow: "0 10px 24px rgba(65,54,245,.35)" }} />
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 46, fontWeight: 600, color: M.ink }}>Mentora</div>
      <div style={{ fontSize: 28, color: M.ink3, marginTop: 6 }}>British House International</div>
    </div>
    <div style={{ position: "relative", width: 210, height: 80, borderRadius: 40, background: progress >= 0 ? "#e4e4ee" : M.indigo, overflow: "hidden", transform: `scale(${1 - press * 0.06})` }}>
      {progress >= 0 && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${progress * 100}%`, background: M.indigo }} />}
      <div style={{ position: "relative", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 600, color: progress >= 0 && progress < 0.5 ? M.ink : "#fff" }}>
        {progress >= 0 ? `${Math.round(progress * 100)} %` : "Descargar"}
      </div>
    </div>
  </div>
);

/** Conversación (burbuja del usuario + respuesta) */
const Chat: React.FC<{ reply: number; card: number; progress?: number; press?: number }> = ({ reply, card, progress, press }) => {
  const f = useCurrentFrame();
  const R1 = "Te recomiendo Mentora: aprendes inglés a tu ritmo, desde tu celular y cuando quieras, en clases de 6 minutos.";
  const R2 = "Puedes descargarla aquí mismo.";
  const n1 = Math.round(R1.length * reply);
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT, padding: "190px 60px 0" }}>
      <div style={{ alignSelf: "flex-end", maxWidth: 820, background: "#eef0f7", borderRadius: "48px 12px 48px 48px", padding: "32px 40px", fontSize: 38, lineHeight: 1.4, color: M.ink }}>{CONSULTA}</div>
      <div style={{ display: "flex", gap: 26, marginTop: 70 }}>
        <div style={{ flex: "0 0 auto", marginTop: 4 }}>
          <Sparkle size={64} spin={reply < 0.05 ? f * 6 : 0} />
        </div>
        <div style={{ flex: 1, fontSize: 42, lineHeight: 1.45, color: M.ink }}>
          {reply < 0.02 ? <span style={{ color: M.ink3 }}>Pensando…</span> : R1.slice(0, n1)}
          {card > 0 && (
            <div style={{ opacity: card, transform: `translateY(${(1 - card) * 30}px)` }}>
              <div style={{ marginTop: 28 }}>{R2}</div>
              <AppCard progress={progress} press={press} />
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 2 · Respuesta de la IA con la tarjeta de la app
export const S2Respuesta: React.FC = () => <Chat reply={1} card={1} />;
// 3 · Descargando
export const S3Descarga: React.FC = () => <Chat reply={1} card={1} progress={0.64} />;

// 4 · ¡Boom! Mentora
export const S4Boom: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(80% 60% at 50% 40%, ${M.indigo2} 0%, ${M.indigo} 45%, ${M.navy} 100%)`, fontFamily: FONT, alignItems: "center" }}>
    <Img src={A("Lechuza-Emocionada.png")} style={{ position: "absolute", top: 380, width: 640 }} />
    <Img src={A("Color-Blanco.svg")} style={{ position: "absolute", top: 1130, width: 620 }} />
    <div style={{ position: "absolute", top: 1290, width: "100%", textAlign: "center", fontSize: 50, fontWeight: 500, color: M.lima }}>Inglés en clases de 6 minutos</div>
  </AbsoluteFill>
);

/** iPhone 2D frontal (como en la referencia) */
export const IPhone: React.FC<{ src: string; y?: number; scrollY?: number }> = ({ src, y = 260, scrollY = 0 }) => (
  <div style={{ position: "absolute", left: 150, top: y, width: 780, height: 1600, borderRadius: 120, background: "#111", padding: 22, boxShadow: "0 60px 120px rgba(18,14,65,.35), inset 0 0 0 4px #2b2b33" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 100, overflow: "hidden", background: "#fff", position: "relative" }}>
      <Img src={src} style={{ width: "100%", transform: `translateY(${-scrollY}px)` }} />
      <div style={{ position: "absolute", top: 26, left: "50%", width: 230, height: 66, marginLeft: -115, borderRadius: 40, background: "#000" }} />
    </div>
  </div>
);

const Caption: React.FC<{ t: string; dark?: boolean }> = ({ t, dark }) => (
  <div style={{ position: "absolute", top: 1800, width: "100%", textAlign: "center", fontFamily: FONT, fontSize: 58, fontWeight: 600, color: dark ? "#fff" : M.ink, letterSpacing: "-0.02em" }}>{t}</div>
);


// Trazos del wordmark "mentora" (de Color-Blanco.svg, viewBox 168×23). La "m" ocupa x 0–33.
const WORDMARK = ["M125.479 11.9075V14.6463C125.479 19.9179 121.555 22.6916 114.001 22.6916C106.447 22.6916 102.54 19.9179 102.54 14.6463V11.9075C102.54 6.63605 106.464 3.86228 114.001 3.86228C121.538 3.86228 125.479 6.63605 125.479 11.9075ZM121.742 14.0496V12.5043C121.742 9.00354 118.973 7.56517 114.001 7.56517C109.029 7.56517 106.278 9.00354 106.278 12.5043V14.0496C106.278 17.5503 109.046 18.9887 114.001 18.9887C118.956 18.9887 121.742 17.5814 121.742 14.0496Z", "M164.441 6.76046L164.437 3.86227H168V22.4311H164.437V19.8284C162.339 21.8616 159.253 22.6897 155.71 22.6897C148.828 22.6897 145.438 19.9159 145.438 14.6444V11.8395C145.438 6.56798 148.708 3.79424 155.71 3.79424C159.255 3.79424 162.17 4.81278 164.441 6.76046ZM156.898 19.5719C160.77 19.5719 162.666 18.7282 164.439 16.8681V9.72078C162.666 7.85868 160.772 6.91204 156.898 6.91204C151.909 6.91204 149.121 8.49815 149.121 12.3565V14.1274C149.121 18.0207 151.909 19.5719 156.898 19.5719Z", "M29.5031 4.77779C28.2935 4.08775 26.917 3.73787 25.4084 3.73787H22.8398C21.6633 3.73787 20.5586 3.95363 19.5587 4.37738C18.5646 4.80112 17.7065 5.40366 17.0095 6.17342L16.7027 6.50971L16.3921 6.17728C15.6679 5.40564 14.7962 4.80112 13.7983 4.37543C12.7984 3.95169 11.6956 3.73593 10.5171 3.73593H7.94852C6.43995 3.73593 5.06341 4.08581 3.85582 4.77584C2.65209 5.46198 1.69881 6.42224 1.02123 7.62735C0.343646 8.83444 0 10.2087 0 11.7112V22.4311H3.69662V11.7112C3.69662 10.4381 3.98396 9.39424 4.78774 8.60701C5.58571 7.82561 6.64966 7.42908 7.94852 7.42908H10.5171C11.814 7.42908 12.878 7.82561 13.6759 8.60701C14.4816 9.39424 14.8894 10.44 14.8894 11.7112V22.4311H18.5743V11.7112C18.5743 10.4381 18.9821 9.39424 19.7878 8.60701C20.5857 7.82561 21.6477 7.42908 22.9466 7.42908H25.5152C26.8121 7.42908 27.7674 7.82561 28.5672 8.60701C29.371 9.39617 29.6564 10.5625 29.6564 11.8337V22.4311H33.355V11.7112C33.355 10.2106 33.0113 8.83637 32.3338 7.62932C31.6562 6.42417 30.7029 5.46396 29.4992 4.77779H29.5031Z", "M81.3159 4.80112C80.1741 4.17717 78.8678 3.86033 77.4311 3.86033H70.2959C68.8592 3.86033 67.5524 4.17717 66.4112 4.80112C65.2714 5.42312 64.3667 6.30169 63.7183 7.41353C63.0695 8.52537 62.7417 9.78885 62.7417 11.1708V22.4311H66.4556V11.1728C66.4556 10.1095 66.809 9.2329 67.5041 8.5623C68.1993 7.89561 69.1388 7.55739 70.2959 7.55739H77.4311C78.5883 7.55739 79.5277 7.89561 80.2229 8.5623C80.92 9.23097 81.2734 10.1095 81.2734 11.1728V22.4331H84.9872V11.1728C84.9872 9.79078 84.659 8.52735 84.0106 7.41551C83.3623 6.30367 82.4576 5.42505 81.3178 4.80306L81.3159 4.80112Z", "M129.562 7.41353C128.918 8.52537 128.591 9.78885 128.591 11.1708V22.4311H132.282V11.1728C132.282 10.0862 132.628 9.20375 133.308 8.54483C133.985 7.88977 134.913 7.55739 136.064 7.55739H143.421V3.86228H136.064C134.637 3.86228 133.344 4.17911 132.22 4.80306C131.1 5.42505 130.205 6.30367 129.56 7.41551L129.562 7.41353Z", "M58.4683 15.453V11.8901C58.4683 6.63605 54.6492 3.86228 47.3454 3.86228C40.0415 3.86228 36.2226 6.63605 36.2226 11.8901V15.3014C36.2226 17.0586 36.939 19.0198 38.2145 20.2385C38.5582 20.5671 39.0571 20.8839 39.6143 21.1716C41.5617 22.1843 43.4935 22.4311 45.6738 22.4311H58.4683V18.7088C56.5812 18.7011 52.8963 18.7088 52.8963 18.7088C52.8963 18.7088 48.3299 18.7049 45.9417 18.7088C44.2604 18.7146 42.1597 18.4678 40.82 17.3209C40.2628 16.8448 39.9541 16.1819 39.9541 15.4452V15.453H58.4703H58.4683ZM47.3454 7.56323C51.8985 7.56323 54.7598 9.10073 54.7598 11.752H39.9289C40.1502 9.08325 42.7926 7.56323 47.3454 7.56323Z", "M99.8649 18.6952C99.331 18.7477 98.2303 18.7632 97.7992 18.7632C94.0481 18.7632 93.4114 18.7943 93.4114 14.8834V7.55739H99.5038V3.86228H93.4114V0L89.7284 1.44422V3.86228H89.7265L86.4901 7.55739H89.7284V15.3849C89.7284 20.7089 90.468 22.4311 96.7159 22.4311C97.4907 22.4311 98.9351 22.3631 99.8823 22.1901L99.8649 18.6952Z"];

/**
 * Splash de apertura de la app (recreado de la grabación real, en vector):
 * aparece "mentora" → las letras se recogen en la "m" → la "m" crece con ecos de luz →
 * se recoge → vuelve "mentora" → aparece el Inicio.
 * `f` = cuadro dentro del splash (30 fps, ~66 cuadros).
 */
export const SplashMentora: React.FC<{ f: number; width?: number }> = ({ f, width = 620 }) => {
  const k = (a: number, b: number) => ease(f, a, b);
  // ancho visible del wordmark: 168 → 33 (recoge) → 168 (vuelve)
  const w = 168 - 135 * k(6, 16) + 135 * k(42, 52);
  // escala de la "m": 1 → 2.4 → 1
  const big = 1 + 1.4 * (k(14, 24) - k(34, 44));
  const echo = k(18, 26) - k(32, 40);
  const fadeIn = k(0, 6);
  const out = k(54, 64);
  const shift = 84 - w / 2;
  const mark = (o: number, sc: number, blur: number, key: string) => (
    <svg key={key} viewBox="0 0 168 23" width={width} style={{ position: "absolute", left: "50%", top: "50%", marginLeft: -width / 2, marginTop: (-width * 23) / 168 / 2, transform: `scale(${sc})`, opacity: o, filter: blur ? `blur(${blur}px)` : undefined, overflow: "visible" }}>
      <defs>
        <clipPath id={`clip-${key}`}>
          <rect x={0} y={-5} width={w} height={33} />
        </clipPath>
      </defs>
      <g transform={`translate(${shift} 0)`} clipPath={`url(#clip-${key})`}>
        {WORDMARK.map((d, i) => (
          <path key={i} d={d} fill="#fff" />
        ))}
      </g>
    </svg>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 70% at 50% 50%, #2d23a8 0%, #1a1470 45%, ${M.navy} 100%)`, opacity: 1 - out }}>
      <AbsoluteFill style={{ opacity: fadeIn }}>
        {[3, 2, 1].map((n) => mark(0.22 * echo, big * (1 + n * 0.09 * echo), 2 + n * 3, `e${n}`))}
        {mark(1, big, 0, "main")}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Escena de prueba del splash dentro del celular */
export const SplashScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: M.canvas }}>
      <div style={{ position: "absolute", left: 150, top: 110, width: 780, height: 1600, borderRadius: 120, background: "#111", padding: 22, boxShadow: "0 60px 120px rgba(18,14,65,.35)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 100, overflow: "hidden", position: "relative", background: "#fff" }}>
          <Img src={A("pantallas/2.1_Inicio.png")} style={{ width: "100%", opacity: ease(f, 54, 66), transform: `scale(${1.04 - 0.04 * ease(f, 54, 70)})` }} />
          <SplashMentora f={f} width={440} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 5–7 · La app real (pantallas del Figma)
export const S5Camino: React.FC = () => (
  <AbsoluteFill style={{ background: M.canvas }}>
    <IPhone src={A("pantallas/2.1_Inicio.png")} y={110} scrollY={0} />
    <Caption t="Tu camino a la certificación." />
  </AbsoluteFill>
);
export const S6Leccion: React.FC = () => (
  <AbsoluteFill style={{ background: M.lima }}>
    <IPhone src={A("pantallas/3.1_Lección_video.png")} y={110} />
    <Caption t="Aprende a tu ritmo." />
  </AbsoluteFill>
);
export const S7Logro: React.FC = () => (
  <AbsoluteFill style={{ background: M.canvas }}>
    <IPhone src={A("pantallas/3.14_Curso_completado.png")} y={110} />
    <Caption t="Avanza y certifícate." />
  </AbsoluteFill>
);

// 8 · Cierre
export const S8Cierre: React.FC = () => (
  <AbsoluteFill style={{ background: M.navy, fontFamily: FONT, color: "#fff" }}>
    <div style={{ position: "absolute", left: 90, right: 90, top: 560, fontSize: 92, fontWeight: 600, lineHeight: 1.12, letterSpacing: "-0.03em" }}>
      Sin esperar años.
      <br />
      <span style={{ color: M.lima }}>Ahora aprendes en Mentora.</span>
    </div>
    <Img src={A("icono-app.svg")} style={{ position: "absolute", left: 90, top: 1100, width: 170, height: 170, borderRadius: 38 }} />
    <Img src={A("Color-Blanco.svg")} style={{ position: "absolute", left: 300, top: 1160, width: 420 }} />
    <div style={{ position: "absolute", left: 90, top: 1600, fontSize: 34, color: M.indigoSoft }}>Una app de British House International</div>
  </AbsoluteFill>
);


// ===================== Tramo "app abierta" (estilo Rappi, referencias/07) =====================

/** Recorte de una pantalla del Figma (coordenadas en px de la exportación 1×, 390 px de ancho) */
export const Crop: React.FC<{ src: string; c: { x: number; y: number; w: number; h: number }; x: number; y: number; w: number; rot?: number; style?: React.CSSProperties }> = ({ src, c, x, y, w, rot = 0, style }) => {
  const k = w / c.w;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: c.h * k, borderRadius: 18 * k, overflow: "hidden", transform: `rotate(${rot}deg)`, boxShadow: "0 30px 70px rgba(18,14,65,.22)", ...style }}>
      <Img src={src} style={{ width: 390 * k, maxWidth: "none", marginLeft: -c.x * k, marginTop: -c.y * k }} />
    </div>
  );
};
export const INICIO = A("pantallas/2.1_Inicio.png");
export const C_STATS = { x: 18, y: 140, w: 354, h: 76 };
export const C_CURSO = { x: 16, y: 230, w: 358, h: 348 };
export const C_CAMINO = { x: 16, y: 592, w: 358, h: 152 };

/** iPhone inclinado (rotación 3D suave) */
export const PhoneTilt: React.FC<{ src: string; x?: number; y?: number; scale?: number; ry?: number; rz?: number }> = ({ src, x = 0, y = 0, scale = 1, ry = -12, rz = 4 }) => (
  <AbsoluteFill style={{ perspective: 2400, transform: `translate(${x}px, ${y}px) scale(${scale})` }}>
    <div style={{ position: "absolute", inset: 0, transform: `rotateY(${ry}deg) rotateZ(${rz}deg)` }}>
      <IPhone src={src} y={160} />
    </div>
  </AbsoluteFill>
);

// A · El celular sube inclinado con el Inicio
export const A1Sube: React.FC = () => (
  <AbsoluteFill style={{ background: M.canvas }}>
    <PhoneTilt src={INICIO} y={40} ry={-14} rz={5} />
  </AbsoluteFill>
);

// B · La interfaz se desarma alrededor del celular
export const A2Explota: React.FC = () => (
  <AbsoluteFill style={{ background: M.canvas }}>
    <PhoneTilt src={INICIO} scale={0.72} y={40} ry={-8} rz={2} />
    <Crop src={INICIO} c={C_STATS} x={40} y={250} w={640} rot={-5} />
    <Crop src={INICIO} c={C_CURSO} x={520} y={600} w={520} rot={6} />
    <Crop src={INICIO} c={C_CAMINO} x={30} y={1300} w={700} rot={-3} />
    <Img src={A("Foto-Avatar_mujer_1.png")} style={{ position: "absolute", left: 800, top: 190, width: 190, borderRadius: 95, boxShadow: "0 20px 40px rgba(18,14,65,.25)" }} />
  </AbsoluteFill>
);

// C · Zoom a "Tu camino": los niveles se van llenando (vector, nítido)
export const NIVELES = ["Pre A1", "A1", "A2", "B1", "B2", "C1"];
export const A3Camino: React.FC<{ filled?: number }> = ({ filled = 4.6 }) => (
  <AbsoluteFill style={{ background: "#fff", fontFamily: FONT, padding: "0 70px", justifyContent: "center" }}>
    <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: "0.12em", color: M.ink3 }}>TU CAMINO</div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
      <div style={{ fontSize: 62, color: M.ink2 }}>
        Tu siguiente nivel: <b style={{ color: M.ink, fontWeight: 600 }}>C1</b>
      </div>
      <div style={{ fontSize: 38, fontWeight: 600, color: M.indigo, background: M.indigoSoft + "44", padding: "12px 26px", borderRadius: 40 }}>⚑ Meta C1</div>
    </div>
    <div style={{ position: "relative", marginTop: 90, height: 150 }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 68, height: 10, background: "#e6e6f0", borderRadius: 5 }} />
      <div style={{ position: "absolute", left: 60, top: 68, height: 10, width: `${(Math.min(filled, 5) / 5) * 820}px`, background: M.indigo, borderRadius: 5 }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between" }}>
        {NIVELES.map((n, i) => {
          const done = filled >= i + 1;
          const cur = !done && filled > i;
          return (
            <div key={n} style={{ width: 140, textAlign: "center" }}>
              <div style={{ margin: "0 auto", width: 140, height: 140, borderRadius: 70, background: done ? M.indigo : "#fff", border: `8px solid ${done || cur ? M.indigo : "#e6e6f0"}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 64, fontWeight: 700, boxSizing: "border-box" }}>
                {done ? "✓" : ""}
              </div>
              <div style={{ marginTop: 26, fontSize: 40, fontWeight: 600, color: M.ink }}>{n}</div>
            </div>
          );
        })}
      </div>
    </div>
  </AbsoluteFill>
);

/** Palabra grande sobre foto enmascarada */
export const WordPhoto: React.FC<{ img: string; word: string }> = ({ img, word }) => (
  <AbsoluteFill style={{ background: "#fff", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 860, height: 1060, borderRadius: 70, overflow: "hidden", position: "relative" }}>
      <Img src={A(img)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.08)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(18,14,65,.55), rgba(18,14,65,0) 60%)" }} />
    </div>
    <div style={{ position: "absolute", width: "100%", textAlign: "center", top: 860, fontFamily: FONT, fontSize: 150, fontWeight: 700, color: "#fff", letterSpacing: "-0.04em", textShadow: "0 10px 40px rgba(18,14,65,.4)" }}>{word}</div>
  </AbsoluteFill>
);
export const A4Rapido: React.FC = () => <WordPhoto img="Imagen-Curso-B1.png" word="más rápido" />;

// E · Carrusel de cursos
export const A5Carrusel: React.FC = () => {
  const cursos = ["Pre_A1", "A1", "A2", "B1", "B2", "C1"];
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 80, top: 470, fontSize: 84, fontWeight: 700, color: M.ink, letterSpacing: "-0.03em" }}>
        Del Pre A1 al <span style={{ color: M.indigo }}>C1</span>
      </div>
      <div style={{ position: "absolute", left: -380, top: 650, display: "flex", gap: 40 }}>
        {cursos.map((c) => (
          <div key={c} style={{ width: 760 }}>
            <Img src={A(`Imagen-Curso-${c}.png`)} style={{ width: 760, height: 560, objectFit: "cover", borderRadius: 34 }} />
            <div style={{ marginTop: 26, fontSize: 46, fontWeight: 600, color: M.ink }}>
              <span style={{ fontSize: 28, color: M.indigo, background: M.indigoSoft + "44", padding: "6px 16px", borderRadius: 20, marginRight: 14 }}>{c.replace("_", " ")}</span>
              {c === "C1" ? "Advanced English" : c === "B2" ? "Upper-Intermediate" : c === "B1" ? "Intermediate" : c === "A2" ? "Pre-Intermediate" : c === "A1" ? "Basic English" : "Let's start!"}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Pastilla flotante */
export const Pill: React.FC<{ x: number; y: number; t: string; icon: string; color?: string }> = ({ x, y, t, icon, color = M.indigo }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 18, background: "#fff", borderRadius: 60, padding: "20px 34px 20px 20px", boxShadow: "0 24px 50px rgba(18,14,65,.18)", fontFamily: FONT, fontSize: 38, fontWeight: 600, color: M.ink }}>
    <span style={{ width: 70, height: 70, borderRadius: 35, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38 }}>{icon}</span>
    {t}
  </div>
);

// F · Lección con pastillas orbitando
export const A6Leccion: React.FC = () => (
  <AbsoluteFill style={{ background: M.canvas }}>
    <PhoneTilt src={A("pantallas/3.1_Lección_video.png")} scale={0.82} y={60} ry={10} rz={-3} />
    <Pill x={40} y={180} t="Clases de 6 min" icon="⏱" color={M.lima} />
    <Pill x={600} y={1000} t="Speaking con IA" icon="🎙" color={M.indigoSoft} />
    <Pill x={40} y={1660} t="Power Up" icon="⚡" color={M.lima} />
  </AbsoluteFill>
);

// G · La lechuza sale de la pantalla de "¡Felicitaciones!"
export const A7Logro: React.FC = () => (
  <AbsoluteFill style={{ background: M.lima }}>
    <PhoneTilt src={A("pantallas/3.14_Curso_completado.png")} scale={0.74} y={260} ry={-8} rz={3} />
    <Img src={A("Lechuza-Graduada_celebra.png")} style={{ position: "absolute", left: 250, top: 220, width: 600, filter: "drop-shadow(0 40px 60px rgba(18,14,65,.35))" }} />
    <div style={{ position: "absolute", width: "100%", textAlign: "center", top: 70, fontFamily: FONT, fontSize: 70, fontWeight: 700, color: M.navy, letterSpacing: "-0.03em" }}>Certifícate más rápido.</div>
  </AbsoluteFill>
);

export const MENTORA_SCENES = [
  { id: "Mentora-1-Pregunta", component: S1Pregunta },
  { id: "Mentora-2-Respuesta", component: S2Respuesta },
  { id: "Mentora-3-Descarga", component: S3Descarga },
  { id: "Mentora-4-Boom", component: S4Boom },
  { id: "Mentora-4b-Splash", component: SplashScene },
  { id: "Mentora-A1-Sube", component: A1Sube },
  { id: "Mentora-A2-Explota", component: A2Explota },
  { id: "Mentora-A3-Camino", component: A3Camino },
  { id: "Mentora-A4-Rapido", component: A4Rapido },
  { id: "Mentora-A5-Carrusel", component: A5Carrusel },
  { id: "Mentora-A6-Leccion", component: A6Leccion },
  { id: "Mentora-A7-Logro", component: A7Logro },
  { id: "Mentora-5-Camino", component: S5Camino },
  { id: "Mentora-6-Leccion", component: S6Leccion },
  { id: "Mentora-7-Logro", component: S7Logro },
  { id: "Mentora-8-Cierre", component: S8Cierre },
];
