import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { blurZoom, Drift } from "../../brand/motion";
import { Sfx } from "../../sfx";
import {
  A,
  AI_GRAD,
  AppCard,
  C_CAMINO,
  C_CURSO,
  C_STATS,
  ChatInput,
  CONSULTA,
  Crop,
  Cursor,
  ease,
  FONT,
  INICIO,
  IPhone,
  M,
  NIVELES,
  Pill,
  PhoneTilt,
  Sparkle,
  SplashMentora,
} from "./scenes";

// Anuncio de Mentora (British House International) · 1080×1920 · 30 fps.
// Una toma continua: chat de IA → descarga → apertura (splash real) → app en movimiento → cierre.

const useSpring = (delay: number, damping = 15) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, stiffness: 100 } });
};
const lerp = (f: number, i: number[], o: number[]) =>
  interpolate(f, i, o, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

// ---------- 1 · Pregunta (0–4.6 s): se teclea la consulta y el cursor envía ----------
const P1: React.FC = () => {
  const f = useCurrentFrame();
  const typed = Math.round(interpolate(f, [26, 104], [0, CONSULTA.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const cx = lerp(f, [104, 124], [700, 945]);
  const cy = lerp(f, [104, 124], [1660, 1296]);
  const press = interpolate(f, [126, 129, 134], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const send = ease(f, 130, 140);
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT, transform: `scale(${1 + f * 0.0004})` }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 520 - send * 120, opacity: ease(f, 0, 18) * (1 - send) }}>
        <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: "-0.03em", backgroundImage: AI_GRAD, WebkitBackgroundClip: "text", color: "transparent", lineHeight: 1.1, transform: `translateY(${(1 - ease(f, 0, 18)) * 30}px)` }}>
          ¿Qué necesitas?
        </div>
        <div style={{ fontSize: 46, color: "#8e8ea8", marginTop: 26, lineHeight: 1.35, opacity: ease(f, 8, 24) }}>
          Dime qué necesitas y encontraré una opción adecuada a ti y tu día a día.
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-send * 860}px) scale(${1 - send * 0.12})`, transformOrigin: "1020px 1100px", opacity: 1 - send }}>
        <ChatInput text={CONSULTA} typed={typed} glow={ease(f, 4, 24)} y={1040} />
      </div>
      {f > 100 && <Cursor x={cx} y={cy} press={press} />}
    </AbsoluteFill>
  );
};

// ---------- 2 · Chat (respuesta, tarjeta, descarga y "Abrir") ----------
const R1 = "Te recomiendo Mentora: aprendes inglés a tu ritmo, desde tu celular y cuando quieras, en clases de 6 minutos.";
const P2: React.FC = () => {
  const f = useCurrentFrame();
  const bubble = ease(f, 0, 14);
  const n1 = Math.round(interpolate(f, [26, 80], [0, R1.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const card = ease(f, 82, 98);
  const cx = lerp(f, [96, 116], [560, 870]);
  const cy = lerp(f, [96, 116], [1400, 880]);
  const press1 = interpolate(f, [118, 121, 126], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const progress = f < 122 ? -1 : Math.min(1, interpolate(f, [122, 168], [0, 1], { easing: Easing.inOut(Easing.quad) }));
  const done = f >= 170;
  const press2 = interpolate(f, [180, 183, 188], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // El ícono de la tarjeta se expande hasta llenar la pantalla (se abre la app)
  const open = ease(f, 186, 204);
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT }}>
      <AbsoluteFill style={{ padding: "190px 60px 0", transform: `scale(${1 + f * 0.00035})` }}>
        <div style={{ alignSelf: "flex-end", maxWidth: 820, background: "#eef0f7", borderRadius: "48px 12px 48px 48px", padding: "32px 40px", fontSize: 38, lineHeight: 1.4, color: M.ink, opacity: bubble, transform: `translateY(${(1 - bubble) * 260}px) scale(${0.9 + bubble * 0.1})`, transformOrigin: "100% 0%" }}>
          {CONSULTA}
        </div>
        <div style={{ display: "flex", gap: 26, marginTop: 70, opacity: ease(f, 10, 22) }}>
          <div style={{ flex: "0 0 auto", marginTop: 4 }}>
            <Sparkle size={64} spin={f < 30 ? f * 8 : 240} />
          </div>
          <div style={{ flex: 1, fontSize: 42, lineHeight: 1.45, color: M.ink }}>
            {n1 === 0 ? <span style={{ color: M.ink3 }}>Pensando…</span> : R1.slice(0, n1)}
            <div style={{ opacity: card, transform: `translateY(${(1 - card) * 40}px)` }}>
              <div style={{ marginTop: 28 }}>Puedes descargarla aquí mismo.</div>
              <div style={{ position: "relative" }}>
                {done ? <AppCardOpen press={press2} /> : <AppCard progress={progress} press={press1} />}
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
      {f > 92 && f < 192 && <Cursor x={cx} y={cy} press={Math.max(press1, press2)} />}
      {/* apertura: el ícono crece desde la tarjeta */}
      {open > 0 && (
        <div
          style={{
            position: "absolute",
            left: interpolate(open, [0, 1], [180, -40]),
            top: interpolate(open, [0, 1], [838, -40]),
            width: interpolate(open, [0, 1], [150, 1160]),
            height: interpolate(open, [0, 1], [150, 2000]),
            borderRadius: interpolate(open, [0, 1], [34, 0]),
            background: "linear-gradient(135deg, #1a0b8f, #2a12c4 60%, #3a17ff)",
            overflow: "hidden",
          }}
        >
          <Img src={A("icono-app.svg")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 1 - open * 1.6 }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Tarjeta con el botón "Abrir" tras la descarga */
const AppCardOpen: React.FC<{ press: number }> = ({ press }) => (
  <div style={{ marginTop: 34, borderRadius: 36, background: "#f4f4fa", padding: 30, display: "flex", alignItems: "center", gap: 28 }}>
    <Img src={A("icono-app.svg")} style={{ width: 150, height: 150, borderRadius: 34, boxShadow: "0 10px 24px rgba(65,54,245,.35)" }} />
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 46, fontWeight: 600, color: M.ink }}>Mentora</div>
      <div style={{ fontSize: 28, color: M.ink3, marginTop: 6 }}>British House International</div>
    </div>
    <div style={{ width: 210, height: 80, borderRadius: 40, background: M.ink, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 600, color: "#fff", transform: `scale(${1 - press * 0.06})` }}>Abrir</div>
  </div>
);

// ---------- 3 · Splash real de la app (pantalla completa) → Inicio ----------
const P3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: M.navy }}>
      <Img src={INICIO} style={{ position: "absolute", width: 1080, top: 0, opacity: ease(f, 54, 66), transform: `scale(${1.04 - 0.04 * ease(f, 54, 72)})` }} />
      <SplashMentora f={f} width={640} />
    </AbsoluteFill>
  );
};

// ---------- 4 · App en movimiento (estilo Rappi) ----------
/** El Inicio a pantalla completa se aleja y queda dentro del celular inclinado */
const B1: React.FC = () => {
  const f = useCurrentFrame();
  const p = ease(f, 0, 30);
  const s = interpolate(p, [0, 1], [1080 / 736, 1]);
  return (
    <AbsoluteFill style={{ background: M.canvas }}>
      <AbsoluteFill style={{ transform: `translateY(${(1 - p) * 330 - f * 0.6}px) scale(${s})`, transformOrigin: "540px 960px" }}>
        <AbsoluteFill style={{ perspective: 2400 }}>
          <div style={{ position: "absolute", inset: 0, transform: `rotateY(${-14 * p}deg) rotateZ(${5 * p}deg)` }}>
            <IPhone src={INICIO} y={160} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** La interfaz se desarma: las piezas salen del celular y flotan */
const B2: React.FC = () => {
  const f = useCurrentFrame();
  const fly = (d: number) => springAt(f, d);
  const piece = (k: number, from: [number, number], to: [number, number], rot: number) => ({
    left: interpolate(k, [0, 1], [from[0], to[0]]),
    top: interpolate(k, [0, 1], [from[1], to[1]]) + Math.sin(f / 18 + to[0]) * 10,
    rot: rot * k + Math.sin(f / 25 + to[1]) * 1.2,
  });
  const a = piece(fly(2), [300, 520], [40, 250], -5);
  const b = piece(fly(7), [300, 640], [520, 600], 6);
  const c = piece(fly(12), [300, 1100], [30, 1300], -3);
  return (
    <AbsoluteFill style={{ background: M.canvas }}>
      <PhoneTilt src={INICIO} scale={1 - 0.28 * ease(f, 0, 20)} y={40} ry={-8 - f * 0.05} rz={2} />
      <Crop src={INICIO} c={C_STATS} x={a.left} y={a.top} w={640} rot={a.rot} />
      <Crop src={INICIO} c={C_CURSO} x={b.left} y={b.top} w={520} rot={b.rot} />
      <Crop src={INICIO} c={C_CAMINO} x={c.left} y={c.top} w={700} rot={c.rot} />
      <Img src={A("Foto-Avatar_mujer_1.png")} style={{ position: "absolute", left: 800, top: 190 + Math.sin(f / 20) * 12, width: 190, borderRadius: 95, boxShadow: "0 20px 40px rgba(18,14,65,.25)", transform: `scale(${fly(16)})` }} />
    </AbsoluteFill>
  );
};
const springAt = (f: number, d: number) => spring({ frame: f - d, fps: 30, config: { damping: 14, stiffness: 110 } });

/** Zoom a "Tu camino": los niveles se van marcando */
const B3: React.FC = () => {
  const f = useCurrentFrame();
  const filled = interpolate(f, [12, 60], [0, 4.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z = ease(f, 0, 18);
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT, padding: "0 70px", justifyContent: "center", transform: `scale(${1.5 - 0.5 * z + f * 0.0006})`, filter: `blur(${(1 - z) * 10}px)` }}>
      <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: "0.12em", color: M.ink3 }}>TU CAMINO</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
        <div style={{ fontSize: 62, color: M.ink2 }}>
          Tu siguiente nivel: <b style={{ color: M.ink, fontWeight: 600 }}>{NIVELES[Math.min(5, Math.floor(filled))]}</b>
        </div>
        <div style={{ fontSize: 38, fontWeight: 600, color: M.indigo, background: M.indigoSoft + "44", padding: "12px 26px", borderRadius: 40 }}>⚑ Meta C1</div>
      </div>
      <div style={{ position: "relative", marginTop: 90, height: 150 }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 68, height: 10, background: "#e6e6f0", borderRadius: 5 }} />
        <div style={{ position: "absolute", left: 60, top: 68, height: 10, width: `${(Math.min(filled, 5) / 5) * 820}px`, background: M.indigo, borderRadius: 5 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between" }}>
          {NIVELES.map((n, i) => {
            const pop = Math.max(0, Math.min(1, filled - i));
            const done = pop >= 1;
            return (
              <div key={n} style={{ width: 140, textAlign: "center" }}>
                <div style={{ margin: "0 auto", width: 140, height: 140, borderRadius: 70, background: done ? M.indigo : "#fff", border: `8px solid ${pop > 0 ? M.indigo : "#e6e6f0"}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 64, fontWeight: 700, boxSizing: "border-box", transform: `scale(${1 + Math.sin(pop * Math.PI) * 0.18})` }}>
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
};

/** Palabra grande sobre foto que crece */
const B4: React.FC<{ img: string; word: string }> = ({ img, word }) => {
  const f = useCurrentFrame();
  const g = useSpring(0, 18);
  const w = ease(f, 6, 22);
  return (
    <AbsoluteFill style={{ background: "#fff", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 860, height: 1060, borderRadius: 70, overflow: "hidden", position: "relative", transform: `scale(${0.6 + 0.4 * g})` }}>
        <Img src={A(img)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.15 - f * 0.002})` }} />
        <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(18,14,65,.55), rgba(18,14,65,0) 60%)" }} />
      </div>
      <div style={{ position: "absolute", width: "100%", textAlign: "center", top: 860, fontFamily: FONT, fontSize: 150, fontWeight: 700, color: "#fff", letterSpacing: "-0.04em", textShadow: "0 10px 40px rgba(18,14,65,.4)", opacity: w, transform: `translateY(${(1 - w) * 50}px)` }}>
        {word}
      </div>
    </AbsoluteFill>
  );
};

/** Carrusel de cursos deslizándose */
const CURSOS: [string, string][] = [
  ["Pre_A1", "Let's start!"],
  ["A1", "Basic English"],
  ["A2", "Pre-Intermediate"],
  ["B1", "Intermediate"],
  ["B2", "Upper-Intermediate"],
  ["C1", "Advanced English"],
];
const B5: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 60], [200, -2700], { easing: Easing.bezier(0.45, 0, 0.2, 1) });
  const v = Math.abs(interpolate(f, [0, 30, 60], [0, 1, 0]));
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 80, top: 470, fontSize: 84, fontWeight: 700, color: M.ink, letterSpacing: "-0.03em", opacity: ease(f, 0, 12) }}>
        Del Pre A1 al <span style={{ color: M.indigo }}>C1</span>
      </div>
      <div style={{ position: "absolute", left: x, top: 650, display: "flex", gap: 40, filter: `blur(${v * 6}px)` }}>
        {CURSOS.map(([c, t]) => (
          <div key={c} style={{ width: 760 }}>
            <Img src={A(`Imagen-Curso-${c}.png`)} style={{ width: 760, height: 560, objectFit: "cover", borderRadius: 34 }} />
            <div style={{ marginTop: 26, fontSize: 46, fontWeight: 600, color: M.ink }}>
              <span style={{ fontSize: 28, color: M.indigo, background: M.indigoSoft + "44", padding: "6px 16px", borderRadius: 20, marginRight: 14 }}>{c.replace("_", " ")}</span>
              {t}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Lección con pastillas que orbitan */
const B6: React.FC = () => {
  const f = useCurrentFrame();
  const pill = (i: number, x: number, y: number) => {
    const s = springAt(f, 6 + i * 6);
    return { x: x + Math.sin(f / 22 + i * 2) * 18, y: y + Math.cos(f / 26 + i) * 14, s };
  };
  const p1 = pill(0, 40, 180);
  const p2 = pill(1, 600, 1000);
  const p3 = pill(2, 40, 1660);
  const rise = ease(f, 0, 22);
  return (
    <AbsoluteFill style={{ background: M.canvas }}>
      <PhoneTilt src={A("pantallas/3.1_Lección_video.png")} scale={0.82} y={60 + (1 - rise) * 300} ry={10 - f * 0.06} rz={-3} />
      {[
        [p1, "Clases de 6 min", "⏱", M.lima],
        [p2, "Speaking con IA", "🎙", M.indigoSoft],
        [p3, "Power Up", "⚡", M.lima],
      ].map(([p, t, ic, col]) => {
        const q = p as { x: number; y: number; s: number };
        return (
          <div key={t as string} style={{ position: "absolute", inset: 0, transform: `scale(${q.s})`, transformOrigin: `${q.x + 150}px ${q.y + 50}px`, opacity: q.s }}>
            <Pill x={q.x} y={q.y} t={t as string} icon={ic as string} color={col as string} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** La lechuza graduada sale de la pantalla de "¡Felicitaciones!" */
const B7: React.FC = () => {
  const f = useCurrentFrame();
  const owl = useSpring(10, 11);
  const fl = Math.sin(f / 14) * 12;
  return (
    <AbsoluteFill style={{ background: M.lima }}>
      <PhoneTilt src={A("pantallas/3.14_Curso_completado.png")} scale={0.74} y={260} ry={-8 + f * 0.05} rz={3} />
      <Img src={A("Lechuza-Graduada_celebra.png")} style={{ position: "absolute", left: 250, top: 220 + (1 - owl) * 600 + fl, width: 600, transform: `scale(${0.5 + owl * 0.5}) rotate(${(1 - owl) * -20}deg)`, filter: "drop-shadow(0 40px 60px rgba(18,14,65,.35))" }} />
      <div style={{ position: "absolute", width: "100%", textAlign: "center", top: 70, fontFamily: FONT, fontSize: 70, fontWeight: 700, color: M.navy, letterSpacing: "-0.03em", opacity: ease(f, 4, 18), transform: `translateY(${(1 - ease(f, 4, 18)) * 30}px)` }}>
        Certifícate más rápido.
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5 · Cierre: flood navy y mensaje ----------
const P5: React.FC = () => {
  const f = useCurrentFrame();
  const flood = ease(f, 0, 12);
  const l1 = ease(f, 10, 26);
  const l2 = ease(f, 18, 34);
  const logo = ease(f, 30, 46);
  return (
    <AbsoluteFill style={{ background: M.lima, fontFamily: FONT, color: "#fff" }}>
      <div style={{ position: "absolute", left: 540 - 1500 * flood, top: 1100 - 1500 * flood, width: 3000 * flood, height: 3000 * flood, borderRadius: "50%", background: M.navy }} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, fontSize: 92, fontWeight: 600, lineHeight: 1.12, letterSpacing: "-0.03em" }}>
        <div style={{ overflow: "hidden" }}>
          <div style={{ transform: `translateY(${(1 - l1) * 110}%)` }}>Sin esperar años.</div>
        </div>
        <div style={{ overflow: "hidden", color: M.lima }}>
          <div style={{ transform: `translateY(${(1 - l2) * 110}%)` }}>Ahora aprendes</div>
        </div>
        <div style={{ overflow: "hidden", color: M.lima }}>
          <div style={{ transform: `translateY(${(1 - l2) * 110}%)` }}>en Mentora.</div>
        </div>
      </div>
      <div style={{ opacity: logo, transform: `translateY(${(1 - logo) * 30}px)` }}>
        <Img src={A("icono-app.svg")} style={{ position: "absolute", left: 90, top: 1160, width: 170, height: 170, borderRadius: 38 }} />
        <Img src={A("Color-Blanco.svg")} style={{ position: "absolute", left: 300, top: 1220, width: 420 }} />
        <div style={{ position: "absolute", left: 90, top: 1660, fontSize: 34, color: M.indigoSoft }}>Una app de British House International</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Montaje ----------
type Sc = { k: string; d: number; node: React.ReactNode; drift?: boolean; tr?: number };
const SCENES: Sc[] = [
  { k: "pregunta", d: 140, node: <P1 />, tr: 8 },
  { k: "chat", d: 206, node: <P2 />, tr: 4 },
  { k: "splash", d: 70, node: <P3 />, tr: 6 },
  { k: "sube", d: 44, node: <B1 />, tr: 12 },
  { k: "explota", d: 50, node: <B2 />, drift: true, tr: 14 },
  { k: "camino", d: 66, node: <B3 />, tr: 12 },
  { k: "rapido", d: 40, node: <B4 img="Imagen-Curso-B1.png" word="más rápido" />, tr: 12 },
  { k: "carrusel", d: 60, node: <B5 />, tr: 12 },
  { k: "leccion", d: 56, node: <B6 />, drift: true, tr: 12 },
  { k: "logro", d: 60, node: <B7 />, tr: 6 },
  { k: "cierre", d: 96, node: <P5 />, drift: true },
];
const total = SCENES.reduce((a, s) => a + s.d, 0) - SCENES.reduce((a, s) => a + (s.tr ?? 0), 0);
export const MENTORA_REEL = { fps: 30, width: 1080, height: 1920, durationInFrames: total };

/** Inicio de cada escena en el video final (para colocar efectos) */
const starts = (() => {
  const o: Record<string, number> = {};
  let t = 0;
  for (const s of SCENES) {
    o[s.k] = t;
    t += s.d - (s.tr ?? 0);
  }
  return o;
})();

export const MentoraReel: React.FC = () => {
  const s = starts;
  const music = (fr: number) => interpolate(fr, [0, 15, total - 45, total], [0.2, 0.5, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <TransitionSeries>
        {SCENES.map((sc, i) => (
          <React.Fragment key={sc.k}>
            {i > 0 && (SCENES[i - 1].tr ?? 0) > 0 && (
              <TransitionSeries.Transition presentation={blurZoom()} timing={linearTiming({ durationInFrames: SCENES[i - 1].tr ?? 0, easing: Easing.inOut(Easing.cubic) })} />
            )}
            <TransitionSeries.Sequence durationInFrames={sc.d} name={sc.k}>
              {sc.drift ? <Drift>{sc.node}</Drift> : sc.node}
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
      </TransitionSeries>

      <Audio src={staticFile("music/mentora-28s.wav")} volume={music} />

      {/* Tecleo suave */}
      {new Array(13).fill(0).map((_, i) => (
        <Sfx key={i} id="transitions/flash-cut" at={28 + i * 6} volume={0.08} />
      ))}
      <Sfx id="ui-sounds/soft-click" at={126} volume={0.4} />
      <Sfx id="cinematic-whooshes/silk-sweep" at={128} volume={0.4} />
      <Sfx id="product-sounds/glint" at={s.chat + 26} volume={0.35} />
      <Sfx id="transitions/air-transition" at={s.chat + 82} volume={0.35} />
      <Sfx id="ui-sounds/soft-click" at={s.chat + 118} volume={0.4} />
      <Sfx id="risers/reverse-swell" at={s.chat + 122} volume={0.45} />
      <Sfx id="ui-sounds/soft-click" at={s.chat + 180} volume={0.4} />
      <Sfx id="bass-impacts/soft-impact" at={s.chat + 188} volume={0.65} />
      <Sfx id="bass-impacts/sub-swell" at={s.splash + 10} volume={0.4} />
      <Sfx id="product-sounds/glint" at={s.splash + 18} volume={0.35} />
      <Sfx id="cinematic-whooshes/deep-pass" at={s.sube} volume={0.45} />
      <Sfx id="transitions/air-transition" at={s.explota + 2} volume={0.4} />
      <Sfx id="cinematic-whooshes/silk-sweep" at={s.camino} volume={0.35} />
      <Sfx id="bass-impacts/soft-impact" at={s.rapido} volume={0.45} />
      <Sfx id="cinematic-whooshes/deep-pass" at={s.carrusel} volume={0.45} />
      <Sfx id="transitions/air-transition" at={s.leccion} volume={0.35} />
      <Sfx id="product-sounds/glint" at={s.logro + 12} volume={0.4} />
      <Sfx id="bass-impacts/soft-impact" at={s.cierre} volume={0.6} />
    </AbsoluteFill>
  );
};
