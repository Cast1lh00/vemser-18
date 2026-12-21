import CodeBlock from "@/components/CodeBlock";
import PageHeader from "@/components/PageHeader";
import Secao from "@/components/Secao";

const codigoTs = `function soma(a: number, b: number): number {
  return a + b;
}`;

const codigoJs = `function soma(a, b) {
  return a + b;
}`;

export default function Transpilacao() {
  return (
    <div className="space-y-12">
      <PageHeader
        titulo="Transpilação"
        subtitulo="Como o TypeScript é convertido em JavaScript antes de rodar no navegador."
      />

      <Secao titulo="O que é">
        <p>
          O navegador só executa JavaScript. O TypeScript adiciona tipos ao código, e a
          transpilação remove esses tipos e gera JavaScript equivalente, com o mesmo comportamento.
        </p>
      </Secao>

      <Secao titulo="Exemplo">
        <div className="grid gap-4 md:grid-cols-2">
          <CodeBlock titulo="TypeScript (.ts)" codigo={codigoTs} />
          <CodeBlock titulo="JavaScript gerado (.js)" codigo={codigoJs} />
        </div>
        <p>Os tipos desaparecem na saída. O number não existe no JavaScript gerado.</p>
      </Secao>

      <Secao titulo="Ferramentas">
        <p>
          O tsc é o compilador oficial do TypeScript. Ele verifica os tipos e gera o JavaScript
          de acordo com o tsconfig.json.
        </p>
        <p>
          O Next.js usa o SWC, um compilador escrito em Rust. A documentação do Next.js diz que ele
          substitui o Babel na transpilação de arquivos individuais e o Terser na minificação.
        </p>
        <p>
          O Vite usa o esbuild para transpilar TypeScript e o Rollup para empacotar o projeto. O
          esbuild é muito rápido, mas não verifica tipos, por isso projetos Vite costumam rodar o
          tsc separadamente.
        </p>
      </Secao>

      <Secao titulo="Pontos importantes">
        <p>Transpilar não significa checar tipos. Um erro de tipo pode passar pelo transpilador sem aviso.</p>
        <p>O arquivo gerado é o que o navegador lê. Por isso, ele é o alvo da transpilação e da minificação.</p>
      </Secao>

      <Secao titulo="Fontes">
        <ul className="list-disc space-y-1 pl-6 text-slate-700">
          <li>Documentação do Next.js: Next.js Compiler (SWC)</li>
          <li>Documentação do Vite: Features, seção TypeScript</li>
        </ul>
      </Secao>
    </div>
  );
}
