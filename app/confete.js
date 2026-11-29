"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// Carrega a biblioteca em um chunk separado, fora do caminho crítico da página.
// Sem SSR, ela usa o tamanho da janela como largura e altura padrão.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

const CONSULTA = "(prefers-reduced-motion: reduce)";

function assinar(aoMudar) {
  const media = window.matchMedia(CONSULTA);
  media.addEventListener("change", aoMudar);
  return () => media.removeEventListener("change", aoMudar);
}

export default function Confete() {
  // Respeita quem prefere menos animação (e poupa CPU nesse caso).
  // No servidor não há janela, então nada é renderizado.
  const reduzirMovimento = useSyncExternalStore(
    assinar,
    () => window.matchMedia(CONSULTA).matches,
    () => true,
  );

  if (reduzirMovimento) return null;

  return (
    <Confetti
      recycle={false}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
