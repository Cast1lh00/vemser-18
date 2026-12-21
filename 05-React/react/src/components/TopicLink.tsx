import Link from "next/link";

type TopicLinkProps = {
  href: string;
  titulo: string;
  descricao: string;
};

export default function TopicLink({ href, titulo, descricao }: TopicLinkProps) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-700"
    >
      <h2 className="text-lg font-bold text-blue-800">{titulo}</h2>
      <p className="mt-2 leading-relaxed text-slate-700">{descricao}</p>
    </Link>
  );
}
