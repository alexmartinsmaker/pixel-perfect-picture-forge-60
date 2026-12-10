import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/logo.png.asset.json";
import bussola from "@/assets/bussola.png.asset.json";
import rutePensando from "@/assets/rute-pensando.png.asset.json";
import ruteRobotica from "@/assets/rute-robotica.png.asset.json";

const FORM_URL = "https://forms.gle/m1XK9DDPANNG5Vkr5";
const WORKSHOP_TIME = "19h";
const TITLE = "Oficinas gratuitas de hobbies | Rota do Fazer";
const DESC =
  "Oficinas online e gratuitas de robótica, música, leitura e etiqueta em janeiro de 2027, pelo Google Meet. Escolha seus temas e participe.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Cta({ className = "" }: { className?: string }) {
  return (
    <a
      href={FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-cta ${className}`}
      aria-label="Inscreva-se (abre o formulário em uma nova aba)"
    >
      Inscreva-se <span aria-hidden>→</span>
    </a>
  );
}

function Compass({ className = "" }: { className?: string }) {
  return <img src={bussola.url} alt="" aria-hidden className={className} />;
}

const topics = [
  { name: "Robótica", workshopId: "robotica" },
  { name: "Música", workshopId: "musica" },
  { name: "Leitura", workshopId: "leitura" },
  { name: "Etiqueta", workshopId: "etiqueta" },
];

type Workshop = {
  id: string;
  when: string;
  weekday: string;
  theme: string;
  host: string;
  about: string;
};

const workshops: Workshop[] = [
  {
    id: "robotica",
    when: "18/01/2027",
    weekday: "segunda-feira",
    theme: "Robótica com simuladores",
    host: "Alex Martins dos Santos",
    about: "Montar e testar um circuito direto na tela, com Tinkercad e MakeCode, sem comprar nada.",
  },
  {
    id: "leitura",
    when: "19/01/2027",
    weekday: "terça-feira",
    theme: "Leitura",
    host: "Lucy Araújo",
    about: "Como escolher um livro, criar o hábito e começar sem medo de não chegar ao fim.",
  },
  {
    id: "etiqueta",
    when: "20/01/2027",
    weekday: "quarta-feira",
    theme: "Etiqueta",
    host: "Vanessa Santiago",
    about: "Como se sair bem em situações do dia a dia, do jantar de trabalho ao aniversário, sem regras complicadas.",
  },
  {
    id: "musica",
    when: "21/01/2027",
    weekday: "quinta-feira",
    theme: "Ouvir Música",
    host: "Santiago Dias",
    about: "Descobrir gêneros novos, montar playlist e aproveitar mais o que já se ouve.",
  },
];

const hosts = [
  [
    "Alex Martins dos Santos",
    "Conduz a oficina de robótica com simuladores, pela Rota do Fazer, uma plataforma de cursos para explorar hobbies.",
  ],
  ["Lucy Araújo", "Conduz a oficina de leitura."],
  ["Vanessa Santiago", "Conduz a oficina de etiqueta."],
  ["Santiago Dias", "Conduz a oficina de ouvir música."],
];

export function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <img src={logo.url} alt="Rota do Fazer" className="h-20 w-20 shrink-0 scale-125 sm:h-24 sm:w-24" />
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border-2 border-ink px-5 py-2 font-display text-sm font-bold transition-colors hover:bg-ink hover:text-ink-foreground"
        >
          Inscreva-se
        </a>
      </header>

      {/* Chamada principal */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.1fr_1fr] md:pt-12">
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-accent px-4 py-1.5 font-display text-sm font-bold text-accent-foreground">
            Oficinas gratuitas · abertas a todos
          </span>
          <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Escolha um tema e comece um <span className="text-primary">hobby</span> novo
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Robótica, música, leitura e etiqueta em encontros online, gratuitos e abertos a quem quer aprender algo
            novo sem complicação.
          </p>
          <dl className="mt-7 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ["Oficinas", "4 opções em janeiro"],
              ["Onde", "Google Meet"],
              ["Custo", "Gratuito"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border-2 border-border bg-card p-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-secondary">{k}</dt>
                <dd className="mt-1 font-display font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Cta />
            <a
              href="#oficinas"
              className="font-display text-sm font-bold text-primary underline-offset-4 hover:underline"
            >
              Ver as quatro oficinas
            </a>
            <p className="text-sm text-muted-foreground">
              Sempre às {WORKSHOP_TIME} · Gratuito · Participe de quantas oficinas quiser
            </p>
            <p className="flex max-w-lg items-start gap-2 rounded-2xl border-2 border-dashed border-primary/45 bg-card px-4 py-3 text-sm font-semibold">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>Ao se inscrever, você também recebe um e-book sobre como os hobbies podem nos fazer bem.</span>
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <Compass className="spin-slow absolute -right-16 -top-16 w-48 opacity-20" />
          <img
            src={rutePensando.url}
            alt="Dona Rute pensando em qual hobby começar"
            className="relative w-full rounded-[2rem] border-4 border-ink shadow-card"
          />
          <p className="absolute -bottom-5 left-4 rotate-[-3deg] rounded-xl bg-secondary px-4 py-2 font-display font-extrabold text-secondary-foreground">
            Criar, errar, rir e repetir
          </p>
        </div>
      </section>

      {/* Temas das oficinas */}
      <section className="border-b-2 border-border py-14">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">Quatro temas para explorar</p>
          <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">O que vamos conversar</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Cada encontro é dedicado a um tema. Escolha uma opção para ver a data, quem conduz e o que você vai
            aprender.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <li key={topic.name}>
                <a
                  href={`#oficina-${topic.workshopId}`}
                  aria-label={`Ver oficina de ${topic.name}`}
                  className="flex items-center justify-between rounded-2xl border-2 border-border bg-card px-5 py-4 font-display font-bold transition-colors hover:border-primary hover:bg-accent focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {topic.name} <span aria-hidden className="text-primary">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Oficinas */}
      <section id="oficinas" className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-black sm:text-4xl">Escolha a sua oficina</h2>
              <p className="mt-4 max-w-2xl opacity-80">
                Quatro encontros online e gratuitos em janeiro de 2027, sempre às {WORKSHOP_TIME}. Você pode se
                inscrever em quantas quiser.
              </p>
            </div>
            <span className="rounded-full bg-primary px-4 py-1.5 font-display text-sm font-bold text-primary-foreground">
              Inscrições abertas
            </span>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {workshops.map((w) => (
              <li id={`oficina-${w.id}`} key={w.when} className="flex scroll-mt-6 flex-col rounded-3xl border-2 border-ink-foreground/25 p-6">
                <div className="flex items-center gap-3">
                  <Compass className="h-6 w-6 shrink-0 opacity-70" />
                  <p className="font-display text-sm font-bold uppercase tracking-wider opacity-70">{w.weekday}</p>
                </div>
                <p className="mt-1 font-display text-3xl font-black">
                  {w.when}
                  <span className="ml-2 text-xl font-extrabold opacity-80">às {WORKSHOP_TIME}</span>
                </p>
                <h3 className="mt-3 font-display text-xl font-extrabold">{w.theme}</h3>
                <p className="mt-1 font-display text-sm font-bold text-primary">com {w.host}</p>
                <p className="mt-3 opacity-80">{w.about}</p>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-ink-foreground px-5 py-2.5 font-display text-sm font-extrabold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  aria-label={`Inscreva-se em ${w.theme} (abre o formulário em uma nova aba)`}
                >
                  Inscreva-se <span aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Para quem é */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="font-display text-3xl font-black sm:text-4xl">Para quem é</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:col-span-2">
          {[
            ["Adultos com mais de 30 anos", "Que querem aprender algo novo para se divertir."],
            ["Quem ainda não sabe por onde começar", "Vamos explorar juntos os primeiros passos."],
            ["Sem experiência", "Você não precisa conhecer o tema para participar."],
            ["Aberto a todos", "Não é necessário assinar ou já fazer parte da Rota do Fazer."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border-2 border-border bg-card p-5">
              <h3 className="font-display text-lg font-extrabold">{t}</h3>
              <p className="mt-1 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Como é um encontro */}
      <section className="bg-accent py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <img
              src={ruteRobotica.url}
              alt="Dona Rute experimentando robótica"
              className="w-full rounded-[2rem] border-4 border-ink shadow-card"
            />
            <p className="absolute -bottom-5 left-4 rotate-[-3deg] rounded-xl bg-secondary px-4 py-2 font-display font-extrabold text-secondary-foreground">
              Exemplo: a oficina de robótica
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">Como é um encontro</p>
            <h2 className="mt-2 font-display text-3xl font-black text-accent-foreground sm:text-4xl">
              Ver como se começa, e se divertir no caminho
            </h2>
            <p className="mt-4 text-lg">
              Em cada uma das quatro oficinas mostramos o primeiro passo na prática: montar e testar um robô na tela,
              descobrir músicas novas, escolher um livro que dê vontade de ler ou se sair bem em uma situação do dia a
              dia. Ou de qualquer outro jeito que combine com você.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "Você pode só assistir ou acompanhar no seu ritmo.",
                "Não é preciso preparar nada antes do encontro.",
                "Nada para comprar: as ferramentas são gratuitas, e o MakeCode não exige cadastro.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Compass className="mt-0.5 h-6 w-6 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quem conduz + como funciona */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
        <div className="rounded-3xl border-2 border-border bg-card p-7">
          <p className="text-sm font-bold uppercase tracking-wider text-secondary">Quem conduz</p>
          <ul className="mt-3 space-y-5">
            {hosts.map(([name, role]) => (
              <li key={name}>
                <h2 className="font-display text-2xl font-black">{name}</h2>
                <p className="mt-2 text-muted-foreground">{role}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border-2 border-border bg-card p-7">
          <p className="text-sm font-bold uppercase tracking-wider text-secondary">Como participar</p>
          <h2 className="mt-2 font-display text-2xl font-black">Online, pelo Google Meet</h2>
          <p className="mt-3 text-muted-foreground">
            Após a inscrição, você recebe por e-mail a confirmação, os lembretes e um e-book sobre como os hobbies podem
            nos fazer bem. O link do Meet e as instruções de acesso são enviados antes de cada encontro. Todos os
            encontros começam às {WORKSHOP_TIME}.
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground">
        <Compass className="spin-slow absolute -left-20 -bottom-20 w-72 opacity-15" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-display text-3xl font-black sm:text-4xl">Garanta sua vaga em uma oficina</h2>
          <p className="mt-3 text-lg">
            Quatro opções em janeiro de 2027, sempre às {WORKSHOP_TIME} · Escolha a sua e inscreva-se
          </p>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-display text-lg font-extrabold text-ink-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink-foreground"
            aria-label="Inscreva-se (abre o formulário em uma nova aba)"
          >
            Inscreva-se <span aria-hidden>→</span>
          </a>
          <p className="mx-auto mt-6 inline-flex max-w-xl items-center gap-2 rounded-full bg-ink-foreground/15 px-4 py-2 font-display text-sm font-bold">
            <Compass className="h-5 w-5 shrink-0" />
            Ao se inscrever, você também recebe um e-book sobre como os hobbies podem nos fazer bem
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm opacity-90">
            Os dados informados serão utilizados apenas para a inscrição nas oficinas. Enviaremos e-mails de confirmação
            e lembretes sobre cada encontro.
          </p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <img src={logo.url} alt="Rota do Fazer" className="h-20 w-20" />
        <p className="text-sm text-muted-foreground">Rota do Fazer · Criar, errar, rir e repetir</p>
      </footer>
    </div>
  );
}
