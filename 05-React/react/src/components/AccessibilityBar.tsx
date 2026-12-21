"use client";

import { useEffect, useState } from "react";

const TAMANHOS = [100, 112, 125, 150];
const CHAVE = "preferencias-acessibilidade";

export default function AccessibilityBar() {
  const [indice, setIndice] = useState(0);
  const [altoContraste, setAltoContraste] = useState(false);

  // Lê a preferência salva ao carregar a página
  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "{}");
      if (typeof salvo.indice === "number") setIndice(salvo.indice);
      if (typeof salvo.altoContraste === "boolean") setAltoContraste(salvo.altoContraste);
    } catch {
      // localStorage indisponível: segue com os valores padrão
    }
  }, []);

  // Aplica as preferências no <html> e salva no navegador
  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = `${TAMANHOS[indice]}%`;
    html.classList.toggle("alto-contraste", altoContraste);
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ indice, altoContraste }));
    } catch {
      // ignora se não for possível salvar
    }
  }, [indice, altoContraste]);

  const botao =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border-2 border-slate-700 bg-white px-3 font-bold text-slate-900 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <section aria-label="Opções de acessibilidade" className="border-b border-slate-200 bg-slate-100">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-end gap-3 px-6 py-2 text-sm">
        <span className="mr-auto font-semibold text-slate-800">Acessibilidade</span>

        <span className="text-slate-700">Fonte: {TAMANHOS[indice]}%</span>
        <button
          type="button"
          className={botao}
          onClick={() => setIndice((i) => Math.max(0, i - 1))}
          disabled={indice === 0}
          aria-label="Diminuir o tamanho da fonte"
        >
          A−
        </button>
        <button
          type="button"
          className={botao}
          onClick={() => setIndice(0)}
          aria-label="Restaurar o tamanho padrão da fonte"
        >
          A
        </button>
        <button
          type="button"
          className={`${botao} text-lg`}
          onClick={() => setIndice((i) => Math.min(TAMANHOS.length - 1, i + 1))}
          disabled={indice === TAMANHOS.length - 1}
          aria-label="Aumentar o tamanho da fonte"
        >
          A+
        </button>

        <button
          type="button"
          className={botao}
          aria-pressed={altoContraste}
          onClick={() => setAltoContraste((v) => !v)}
        >
          Alto contraste: {altoContraste ? "ligado" : "desligado"}
        </button>
      </div>
    </section>
  );
}
