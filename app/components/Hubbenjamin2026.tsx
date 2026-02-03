"use client";

import { useMemo, useState } from "react";

const EXAMPLES = [
  "Augmenter la fréquentation du public local",
  "Développer le B2B (entreprises / CE / collectivités)",
  "Booster les réservations sur une offre découverte",
  "Créer un temps fort événementiel récurrent",
];

function generateStrategy(goal: string) {
  const g = goal.trim();
  if (!g) return null;

  return {
    title: `Objectif : ${g}`,
    plan: [
      {
        label: "Diagnostic express (48h)",
        bullets: [
          "Clarifier l’audience cible et la proposition de valeur",
          "Identifier les 2–3 canaux les plus rentables à court terme",
          "Définir une mesure simple : trafic / leads / réservations",
        ],
      },
      {
        label: "Plan d’action (2 semaines)",
        bullets: [
          "1 landing page + message clair + CTA unique",
          "1 campagne locale (Meta/Google) + retargeting léger",
          "1 activation terrain/partenaire pour créer un pic",
        ],
      },
      {
        label: "B2B / Partenariats (en parallèle)",
        bullets: [
          "3 packs “groupes” prêts à vendre (simple, lisible, chiffré)",
          "Liste 30 cibles (CE, clubs, collectivités, entreprises)",
          "Séquence contact + créneau découverte sur site",
        ],
      },
      {
        label: "KPI (pilotage hebdo)",
        bullets: [
          "Trafic qualifié + taux de conversion",
          "Coût par lead / réservation",
          "Taux de remplissage sessions / événements",
          "Nombre de partenaires activés",
        ],
      },
    ],
    closing:
      "Je peux adapter ce plan à vos priorités (budget, saisonnalité, audiences) en 10–15 minutes.",
  };
}

export default function HubBenjamin2026() {
  const [goal, setGoal] = useState("");
  const strategy = useMemo(() => generateStrategy(goal), [goal]);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <p className="text-sm text-neutral-400">Candidature interactive</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-2">
            Avez-vous vu ce profil ?
          </h1>
          <p className="text-neutral-300 mt-2">
            Benjamin Chappoux — Vélodrome National (UCPA)
          </p>
        </header>

        <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5 md:p-6 mb-8">
          <h2 className="font-semibold text-lg mb-2">Testez un objectif</h2>
          <p className="text-neutral-300 text-sm mb-4">
            Saisissez un objectif (B2B, digital, événementiel, fréquentation…) :
          </p>

          <div className="flex flex-col md:flex-row gap-3">
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Ex : Augmenter la fréquentation du public local"
              className="flex-1 rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-3 outline-none focus:border-blue-500"
            />
            <button
              onClick={() => setGoal(goal)}
              className="rounded-xl px-5 py-3 bg-blue-600 hover:bg-blue-500 font-semibold"
            >
              Générer
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLES.map((e) => (
              <button
                key={e}
                onClick={() => setGoal(e)}
                className="text-sm px-3 py-2 rounded-full bg-neutral-950 border border-neutral-800 hover:border-neutral-600 text-neutral-200"
              >
                {e}
              </button>
            ))}
          </div>
        </section>

        {strategy ? (
          <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5 md:p-6">
            <h3 className="text-xl font-semibold mb-4">{strategy.title}</h3>

            <div className="space-y-5">
              {strategy.plan.map((block) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-4"
                >
                  <div className="font-semibold mb-2">{block.label}</div>
                  <ul className="list-disc ml-5 text-neutral-200 space-y-1">
                    {block.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="text-neutral-300 mt-5">{strategy.closing}</p>

            <div className="mt-6 flex flex-col md:flex-row gap-3">
              <a
                className="rounded-xl px-5 py-3 bg-neutral-950 border border-neutral-800 hover:border-neutral-600 text-center"
                href="mailto:benjamin.chappoux@gmail.com"
              >
                Me contacter (email)
              </a>
              <a
                className="rounded-xl px-5 py-3 bg-neutral-950 border border-neutral-800 hover:border-neutral-600 text-center"
                href="tel:+33632779282"
              >
                Appeler
              </a>
            </div>
          </section>
        ) : (
          <p className="text-neutral-400 text-sm">
            Clique sur un exemple ci-dessus pour générer une réponse.
          </p>
        )}

        <footer className="text-xs text-neutral-500 mt-10">
          Démo de candidature — aucune donnée sensible demandée.
        </footer>
      </div>
    </main>
  );
}