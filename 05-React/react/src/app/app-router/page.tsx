import CodeBlock from "@/components/CodeBlock";
import PageHeader from "@/components/PageHeader";
import Secao from "@/components/Secao";

const estrutura = `src/app/
├── layout.tsx        → layout global (Header e Footer)
├── page.tsx          → rota "/"
├── transpilacao/
│   └── page.tsx      → rota "/transpilacao"
└── react-vite/
    └── page.tsx      → rota "/react-vite"`;

export default function AppRouter() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="App Router"
        subtitulo="O roteamento moderno do Next.js, baseado em pastas dentro de src/app."
      />

      <Secao titulo="O que é">
        <p>
          O App Router é um roteador baseado em arquivos que usa recursos do React, como Server
          Components, Suspense e Server Functions. Ele é o caminho recomendado pela documentação.
        </p>
      </Secao>

      <Secao titulo="Como uma rota é criada">
        <p>
          Cada pasta dentro de app/ vira uma rota. O arquivo page.tsx dentro dela é o conteúdo
          que aparece. Sem o page.tsx, a pasta não vira rota.
        </p>
        <CodeBlock titulo="Estrutura deste projeto" codigo={estrutura} />
      </Secao>

      <Secao titulo="Layouts">
        <p>
          O layout.tsx envolve as páginas filhas e não é recriado ao trocar de página. Por isso o
          Header e o Footer ficam fixos enquanto o conteúdo muda.
        </p>
      </Secao>

      <Secao titulo="Outros recursos">
        <p>
          Além de layouts e páginas, o App Router aceita arquivos como loading.tsx, usados para
          mostrar um estado de carregamento enquanto a página é preparada.
        </p>
      </Secao>

      <Secao titulo="Fontes">
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Documentação do Next.js: App Router (nextjs.org/docs)</li>
          <li>Documentação do Next.js: Layouts and Pages</li>
        </ul>
      </Secao>
    </div>
  );
}
