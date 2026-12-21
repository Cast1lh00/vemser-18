type CodeBlockProps = {
  titulo?: string;
  codigo: string;
};

export default function CodeBlock({ titulo, codigo }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      {titulo && (
        <p className="border-b border-slate-200 bg-slate-100 px-4 py-2 text-xs uppercase tracking-wider text-slate-700">
          {titulo}
        </p>
      )}
      <pre className="overflow-x-auto bg-slate-100 p-4 text-sm text-slate-800">
        <code>{codigo}</code>
      </pre>
    </div>
  );
}
