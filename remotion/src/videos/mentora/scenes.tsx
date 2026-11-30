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
const FONT = "Lexend, sans-serif";
for (const w of ["400", "500", "600", "700"]) {
  loadFont({ family: "Lexend", url: staticFile(`fonts/lexend/lexend-latin-${w}-normal.woff2`), weight: w });
}

const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
const A = (n: string) => staticFile(`mentora/${n}`);

// Degradado de IA (azul → violeta → rosa), estilo asistentes actuales
const AI_GRAD = "linear-gradient(90deg, #4285f4 0%, #9b72cb 45%, #d96570 85%)";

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
const ChatInput: React.FC<{ text: string; typed: number; glow: number; y: number }> = ({ text, typed, glow, y }) => {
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

const CONSULTA = "Estoy cansado de las clases por horas y esperar 2 a 3 años para poder certificarme. ¿Qué me recomiendas?";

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
const AppCard: React.FC<{ progress?: number; press?: number }> = ({ progress = -1, press = 0 }) => (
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

export const MENTORA_SCENES = [
  { id: "Mentora-1-Pregunta", component: S1Pregunta },
  { id: "Mentora-2-Respuesta", component: S2Respuesta },
  { id: "Mentora-3-Descarga", component: S3Descarga },
  { id: "Mentora-4-Boom", component: S4Boom },
  { id: "Mentora-5-Camino", component: S5Camino },
  { id: "Mentora-6-Leccion", component: S6Leccion },
  { id: "Mentora-7-Logro", component: S7Logro },
  { id: "Mentora-8-Cierre", component: S8Cierre },
];
