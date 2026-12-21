type PageHeaderProps = {
  titulo: string;
  subtitulo: string;
};

export default function PageHeader({ titulo, subtitulo }: PageHeaderProps) {
  return (
    <header className="space-y-3 border-l-4 border-blue-800 pl-5">
      <h1 className="text-4xl font-black uppercase tracking-wide text-slate-900">{titulo}</h1>
      <p className="max-w-2xl text-slate-700">{subtitulo}</p>
    </header>
  );
}
