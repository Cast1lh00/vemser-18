import PageHeader from "@/components/PageHeader";
import TopicLink from "@/components/TopicLink";

const topicos = [
  { href: "/transpilacao", titulo: "Transpilação", descricao: "Como o TypeScript vira JavaScript antes de rodar no navegador." },
  { href: "/react-vite", titulo: "React DOM e Vite", descricao: "Estrutura de um projeto React puro e como o React desenha a página." },
  { href: "/react-router", titulo: "React Router", descricao: "Versão, aplicação e fabricante da biblioteca de rotas." },
  { href: "/app-router", titulo: "App Router", descricao: "Roteamento por pastas, layouts e recursos do Next.js moderno." },
  { href: "/pages-router", titulo: "Pages Router", descricao: "O modelo anterior do Next.js e como ele se diferencia." },
  { href: "/server-client", titulo: "Server e Client Components", descricao: "Quando renderizar no servidor e quando usar o navegador." },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="Pesquisa React e Next.js"
        subtitulo="Cada aba responde a um ponto da pesquisa. Use o menu acima ou os cards abaixo para navegar."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {topicos.map((topico) => (
          <TopicLink key={topico.href} href={topico.href} titulo={topico.titulo} descricao={topico.descricao} />
        ))}
      </div>
    </div>
  );
}
