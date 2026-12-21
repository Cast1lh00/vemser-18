import CodeBlock from "@/components/CodeBlock";
import PageHeader from "@/components/PageHeader";
import Secao from "@/components/Secao";

const paginaSobre = `// pages/sobre.tsx
export default function Sobre() {
  return <h1>Sobre</h1>;
}`;

const app = `// pages/_app.tsx
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}`;

export default function PagesRouter() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="Pages Router"
        subtitulo="O modelo de rotas que foi padrão do Next.js antes da versão 13."
      />

      <Secao titulo="O que é">
        <p>
          O Pages Router usa um roteador baseado em arquivos dentro da pasta pages. Cada arquivo
          vira uma rota: pages/index.tsx é a rota &quot;/&quot; e pages/sobre.tsx é a rota &quot;/sobre&quot;.
        </p>
        <CodeBlock titulo="Exemplo" codigo={paginaSobre} />
      </Secao>

      <Secao titulo="Layout global">
        <p>
          Sem layouts aninhados, o layout comum fica no _app. Ele recebe o componente da página
          atual e as props dela.
        </p>
        <CodeBlock titulo="pages/_app.tsx" codigo={app} />
      </Secao>

      <Secao titulo="Situação atual">
        <p>
          O Pages Router ainda é suportado, mas a documentação recomenda o App Router para novos
          projetos. Ele não usa Server Components, então a separação entre servidor e navegador é
          diferente.
        </p>
      </Secao>

      <Secao titulo="Fontes">
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Documentação do Next.js: Pages Router (nextjs.org/docs)</li>
        </ul>
      </Secao>
    </div>
  );
}
