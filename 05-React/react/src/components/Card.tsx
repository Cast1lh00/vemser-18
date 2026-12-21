type CardProps = {
  titulo: string;
  descricao: string;
};

export default function Card({ titulo, descricao }: CardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200">
      <h3 className="text-lg font-bold text-blue-800">{titulo}</h3>
      <p className="mt-2 leading-relaxed text-slate-700">{descricao}</p>
    </article>
  );
}
