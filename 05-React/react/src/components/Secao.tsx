type SecaoProps = {
  titulo: string;
  children: React.ReactNode;
};

export default function Secao({ titulo, children }: SecaoProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">{titulo}</h2>
      <div className="space-y-4 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}
