import type { Metadata } from "next";
import Section from "@/components/Section";
import SampleForm from "@/components/SampleForm";

// Linea caviale: marchio STORIANE, della stessa famiglia di ZAFRANE. Nessun prezzo pubblicato.

export const metadata: Metadata = {
  title: "Caviale Beluga del Mar Caspio · STORIANE",
  description:
    "STORIANE, il caviale della famiglia ZAFRANE: Beluga (Huso huso) d’allevamento del Mar Caspio, storioni tra i 25 e i 35 anni, grana oltre 3 mm, salatura malossol, tracciabilità CITES.",
  alternates: { canonical: "/caviale" },
};

const SPECS: [string, string][] = [
  ["Specie", "Storione beluga (Huso huso), d’allevamento"],
  ["Origine", "Mar Caspio, Iran"],
  ["Età degli storioni", "Dai 25 ai 35 anni"],
  ["Grana", "Oltre 3 mm di diametro"],
  ["Colore", "Grigio, dal perla chiaro all’antracite"],
  ["Salatura", "Malossol, a basso contenuto di sale"],
  ["Formati", "Latte da 50, 125 e 225 g. Altri formati su richiesta."],
  ["Tracciabilità", "Codice CITES su ogni confezione"],
];

const METHOD = [
  [
    "L’attesa",
    "Il beluga è lo storione che matura più tardi: una femmina produce uova adatte al caviale solo dopo molti anni di crescita. Le nostre uova vengono da storioni tra i 25 e i 35 anni, da cui la grana ampia e la pelle sottile.",
  ],
  [
    "La raccolta",
    "Quando le uova sono mature, vengono estratte e passate a mano su un setaccio, che le separa dalla membrana senza schiacciarle. Poi si sciacquano in acqua fredda e si scelgono per grana e colore.",
  ],
  [
    "Il sale",
    "Malossol significa “poco sale”. Alle uova si aggiunge solo sale fino, intorno al 3% del peso: abbastanza per conservarle e far emergere il gusto, non per coprirlo.",
  ],
  [
    "Il riposo",
    "Il caviale si chiude nelle latte e riposa al freddo, tra −2 e +4 °C, perché il sale si distribuisca in modo uniforme. Da quel momento la catena del freddo non si interrompe più.",
  ],
];

const TASTE = [
  ["Al palato", "Grani grandi e morbidi, che si sciolgono con una leggera pressione. Gusto lungo e burroso, con una nota di nocciola e un ricordo di mare pulito, mai salato."],
  ["Il servizio", "Freddo, sulla latta aperta appoggiata al ghiaccio. Con un cucchiaino di madreperla, osso o corno: il metallo altera il sapore."],
  ["La conservazione", "In frigorifero, nella parte più fredda, tra −2 e +4 °C. Chiusa, la latta si conserva fino alla data indicata; aperta, si consuma entro due giorni."],
];

export default function Caviale() {
  return (
    <>
      <section className="bg-[var(--navy)] px-6 pb-20 pt-10 text-center md:pb-24 md:pt-14">
        <h1 className="sr-only">STORIANE, caviale Beluga del Mar Caspio</h1>
        <img
          src="/storiane.jpg"
          alt="STORIANE, Premium Caviar"
          width={1200}
          height={740}
          className="mx-auto h-auto w-full max-w-[620px]"
        />
        <p className="mx-auto mt-4 max-w-xl text-[17px] leading-[1.7] text-[var(--silver)]">
          Il caviale della famiglia ZAFRANE. Beluga d’allevamento del Mar Caspio, da un produttore del Gilan che
          conosciamo da sempre.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#richiesta" className="btn-silver">Richiedi una degustazione</a>
        </div>
      </section>

      <Section title="Royal Beluga" intro="Tra i caviali più ricercati e pregiati del Caspio: grani grandi, colore grigio, gusto lungo e delicato.">
        <dl className="mx-auto max-w-2xl border-t border-[var(--line)] text-left text-[16px]">
          {SPECS.map(([k, v]) => (
            <div key={k} className="grid gap-1 border-b border-[var(--line)] py-4 md:grid-cols-[200px_1fr] md:gap-8">
              <dt className="text-[var(--muted)]">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="label mt-8">Su richiesta anche caviale Baerii (Acipenser baerii).</p>
      </Section>

      <Section tone="sand" italic title="Il caviale si fa con il tempo, e con poco sale.">
        <ol className="grid gap-12 text-center md:grid-cols-2 md:gap-x-16 md:gap-y-14">
          {METHOD.map(([t, d], i) => (
            <li key={t}>
              <span className="display text-[20px] text-[var(--muted)]">{i + 1}</span>
              <h3 className="display mt-1 text-[32px]">{t}</h3>
              <p className="body mx-auto mt-3 max-w-md">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="In tavola">
        <dl className="grid gap-12 md:grid-cols-3 md:gap-14">
          {TASTE.map(([t, d]) => (
            <div key={t}>
              <dt className="display text-[30px]">{t}</dt>
              <dd className="body mt-3">{d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section className="bg-[var(--navy)] px-6 py-24 text-center text-[var(--silver)] md:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="display text-[36px] text-white md:text-[48px]">Tracciabile, latta per latta.</h2>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.7]">
            Lo storione beluga è una specie protetta dalla convenzione CITES. Ogni latta porta il proprio codice di
            tracciabilità e viaggia refrigerata, con borsa termica e ghiaccio.
          </p>
        </div>
      </section>

      <Section
        id="richiesta"
        title="Per ristoranti, hotel ed eventi"
        intro="Raccontaci il servizio o l’evento: ti proponiamo formati e quantità e organizziamo una degustazione."
      >
        <div className="mx-auto max-w-xl text-left">
          <SampleForm
            products={["Royal Beluga", "Baerii", "Beluga e Baerii"]}
            subject="Richiesta caviale STORIANE"
            cta="Richiedi una degustazione"
          />
        </div>
      </Section>
    </>
  );
}
