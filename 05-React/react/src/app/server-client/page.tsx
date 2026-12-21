import CodeBlock from "@/components/CodeBlock";
import PageHeader from "@/components/PageHeader";
import Secao from "@/components/Secao";

const servidor = `// app/[id]/page.tsx (Server Component, padrão)
import LikeButton from "@/app/ui/like-button";
import { getPost } from "@/lib/data";

export default async function Page({ params }) {
  const { id } = await params;
  const post = await getPost(id);

  return (
    <main>
      <h1>{post.title}</h1>
      <LikeButton likes={post.likes} />
    </main>
  );
}`;

const cliente = `// app/ui/like-button.tsx (Client Component)
"use client";

import { useState } from "react";

export default function LikeButton({ likes }: { likes: number }) {
  const [total, setTotal] = useState(likes);
  return <button onClick={() => setTotal(total + 1)}>{total} curtidas</button>;
}`;

export default function ServerClient() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="Server e Client Components"
        subtitulo="Onde cada parte da página é renderizada: no servidor ou no navegador."
      />

      <Secao titulo="Server Components">
        <p>
          São o padrão em layouts e páginas do App Router. Podem buscar dados no banco ou em APIs,
          usar chaves e tokens sem expô-los ao navegador e enviam menos JavaScript para o cliente.
        </p>
      </Secao>

      <Secao titulo="Client Components">
        <p>
          Recebem a diretiva &quot;use client&quot; no topo do arquivo. São necessários quando há estado,
          eventos como onClick, useEffect ou APIs do navegador, como localStorage.
        </p>
      </Secao>

      <Secao titulo="Como se combinam">
        <p>
          Um Server Component pode renderizar um Client Component e passar props para ele. As
          props precisam ser dados serializáveis, como texto, números e objetos simples.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <CodeBlock titulo="Server Component" codigo={servidor} />
          <CodeBlock titulo="Client Component" codigo={cliente} />
        </div>
      </Secao>

      <Secao titulo="No projeto deste site">
        <p>
          O Header é Client Component, porque usa usePathname para destacar a página atual.
          Os Cards, o Footer, o layout e as páginas são Server Components.
        </p>
      </Secao>

      <Secao titulo="Fontes">
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Documentação do Next.js: Server and Client Components</li>
        </ul>
      </Secao>
    </div>
  );
}
