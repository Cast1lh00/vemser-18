import CodeBlock from "@/components/CodeBlock";
import PageHeader from "@/components/PageHeader";
import Secao from "@/components/Secao";

const exemplo = `import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/sobre", element: <Sobre /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}`;

export default function ReactRouter() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="React Router"
        subtitulo="Versão, aplicação e fabricante da biblioteca de rotas do React."
      />

      <Secao titulo="Versão">
        <p>
          A versão estável mais recente que encontrei foi a 8.3.0, lançada em 23 de julho de 2026.
          Antes de entregar, confira a versão atual no npm.
        </p>
        <p>
          A versão 8.0.0, de 17 de junho de 2026, deixou de lado o pacote react-router-dom. Os
          imports passam a vir de react-router e react-router/dom.
        </p>
      </Secao>

      <Secao titulo="Aplicação">
        <p>
          Em apps React puros, como os criados com Vite, o React Router cuida das rotas no
          navegador. Cada URL mostra um componente diferente, sem recarregar a página. Para isso
          são usados Link e NavLink para navegar.
        </p>
        <CodeBlock titulo="Exemplo de uso" codigo={exemplo} />
      </Secao>

      <Secao titulo="Fabricante">
        <p>
          A biblioteca foi criada pela Remix Software, com lançamento em novembro de 2020. A
          equipe Remix foi adquirida pela Shopify em 2022, e hoje o projeto é desenvolvido pela
          Shopify e pela comunidade.
        </p>
        <p>
          Em novembro de 2024, a versão 7 saiu incorporando o Remix v2, com o modo Framework.
        </p>
      </Secao>

      <Secao titulo="Fontes">
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Changelog oficial do React Router (reactrouter.com)</li>
          <li>Anúncio do React Router v7 (remix.run, 22 de novembro de 2024)</li>
          <li>Verbete React Router (Wikipédia)</li>
        </ul>
      </Secao>
    </div>
  );
}
