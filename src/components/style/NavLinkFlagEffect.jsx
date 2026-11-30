import { NavLink, useLocation, useResolvedPath } from "react-router";
import { useEffect, useState } from "react";

let particleId = 0;

export default function NavLinkFlagEffect({ to, children, flagColor }) {
  // flagColor: { base, glow, text, particles[] }

  const location = useLocation();
  const resolved = useResolvedPath(to);

  // Calcola isActive in modo pulito, con gestione speciale per la root "/"
  const isActive =
    to === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(resolved.pathname);

  const [particles, setParticles] = useState([]);

  // Genera particelle solo quando il link è attivo
  useEffect(() => {
    if (!isActive) {
      setParticles([]);
      return;
    }

    const interval = setInterval(() => {
      const newParticle = {
        id: particleId++,
        left: 50 + Math.random() * 35, // zona destra del background (50-85%)
        top: 10 + Math.random() * 80, // posizione verticale casuale
        yDrift: Math.random() * 14 - 7, // drift verticale lieve: -7px / +7px
        color:
          flagColor.particles[
            Math.floor(Math.random() * flagColor.particles.length)
          ],
        duration: 0.55 + Math.random() * 0.55,
        size: 2 + Math.random() * 3.5,
      };

      setParticles((prev) => [...prev, newParticle]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, newParticle.duration * 1000);
    }, 110);

    return () => clearInterval(interval);
  }, [isActive, flagColor]);

  return (
    <NavLink
      to={to}
      className="relative inline-block px-3 py-1 text-xl font-bold"
    >
      {isActive && (
        <span
          className="flag-bg absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${flagColor.base}70, ${flagColor.glow}28)`,
            boxShadow: `0 0 12px 3px ${flagColor.base}55, inset 0 0 8px ${flagColor.glow}33`,
          }}
        />
      )}

      {/* Testo sempre sopra il background */}
      <span className="relative z-10" style={{ color: flagColor.text }}>
        {children}
      </span>

      {/* Particelle che salgono dall'area del background */}
      {isActive &&
        particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              backgroundColor: p.color,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              boxShadow: `0 0 3px 1px ${p.color}`,
              "--yDrift": `${p.yDrift}px`,
            }}
          />
        ))}
    </NavLink>
  );
}
