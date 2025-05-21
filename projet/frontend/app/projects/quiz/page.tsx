import Link from "next/link";

export default function Quiz() {
  return (
    <div>
      <main className="min-h-screen p-4">
        <h1 className="text-2xl font-bold mb-4">Quiz</h1>
        <p className="mb-4">Cette page est dédiée à la création et gestion de quiz.</p>
        <Link href="/projects" className="text-blue-600 hover:underline">
          Retour aux projets
        </Link>
      </main>
    </div>
  );
}