import CodeBlock from "@/components/CodeBlock";
import PageHeader from "@/components/PageHeader";
import Secao from "@/components/Secao";

const estrutura = `meu-app/
├── index.html        → página única com <div id="root">
├── vite.config.ts    → configuração do Vite
└── src/
    ├── main.tsx      → monta o React dentro da página
    └── App.tsx       → componente principal`;

const mainTsx = `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);`;

export default function ReactVite() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="React DOM e Vite"
        subtitulo="Como é a estrutura de um projeto React puro, sem framework."
      />

      <Secao titulo="React e React DOM">
        <p>
          O React, no núcleo, define componentes, estado e hooks. Ele não sabe desenhar nada na
          tela sozinho.
        </p>
        <p>
          O React DOM é o renderizador para o navegador. Ele pega a árvore de componentes e a
          transforma em elementos da página (o DOM). O createRoot, do react-dom/client, é o
          ponto de entrada.
        </p>
      </Secao>

      <Secao titulo="Estrutura de um projeto Vite">
        <CodeBlock titulo="Estrutura" codigo={estrutura} />
        <p>
          O projeto é uma SPA: o navegador carrega um único index.html, e o JavaScript monta
          as telas dentro do div com id root.
        </p>
      </Secao>

      <Secao titulo="Ponto de entrada (main.tsx)">
        <CodeBlock titulo="src/main.tsx" codigo={mainTsx} />
        <p>
          O StrictMode não aparece na tela. Ele ajuda a encontrar problemas durante o
          desenvolvimento, renderizando os componentes duas vezes.
        </p>
      </Secao>

      <Secao titulo="Observação">
        <p>
          Neste site, quem cuida das rotas é o Next.js. Por isso o React Router não é usado aqui,
          e o código acima serve só para comparação.
        </p>
      </Secao>
    </div>
  );
}
