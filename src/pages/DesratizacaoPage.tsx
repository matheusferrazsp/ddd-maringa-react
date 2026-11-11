import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  ShieldCheck,
  Bug,
  AlertTriangle,
  Home,
  Building2,
  Camera,
  ChevronRight,
  HelpCircle,
  Phone,
  CheckCircle2,
  Search,
} from "lucide-react";
import { usePageSEO } from "../utils/seo";
import "../styles/dedetizadora-embu.css";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

const DESRATIZACAO_SCHEMA_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://dedetizadoramaringa.com.br/#empresa",
      name: "Dedetizadora Maringá",
      url: "https://dedetizadoramaringa.com.br/",
      telephone: "+55-11-94072-4379",
      description:
        "Empresa de controle de pragas sediada em Embu das Artes (SP): dedetização de baratas, desratização, descupinização, controle de mosquitos e percevejos e manejo de pombos e morcegos.",
      areaServed: [
        { "@type": "City", name: "Embu das Artes" },
        { "@type": "City", name: "Taboão da Serra" },
        { "@type": "City", name: "Itapecerica da Serra" },
        { "@type": "City", name: "Cotia" },
        { "@type": "City", name: "Osasco" },
        { "@type": "City", name: "Barueri" },
        { "@type": "City", name: "Carapicuíba" },
        { "@type": "City", name: "Santana de Parnaíba" },
        { "@type": "City", name: "Itapevi" },
        { "@type": "City", name: "Jandira" },
        { "@type": "City", name: "Vargem Grande Paulista" },
        { "@type": "City", name: "Embu-Guaçu" },
        { "@type": "City", name: "São Lourenço da Serra" },
        { "@type": "City", name: "São Paulo" },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://dedetizadoramaringa.com.br/desratizacao#servico",
      name: "Desratização",
      serviceType: "Controle de ratos e roedores",
      provider: {
        "@id": "https://dedetizadoramaringa.com.br/#empresa",
      },
      areaServed: [
        { "@type": "City", name: "Embu das Artes" },
        { "@type": "City", name: "Taboão da Serra" },
        { "@type": "City", name: "Itapecerica da Serra" },
        { "@type": "City", name: "Cotia" },
        { "@type": "City", name: "Osasco" },
        { "@type": "City", name: "Barueri" },
        { "@type": "City", name: "Carapicuíba" },
        { "@type": "City", name: "Santana de Parnaíba" },
        { "@type": "City", name: "Itapevi" },
        { "@type": "City", name: "Jandira" },
        { "@type": "City", name: "Vargem Grande Paulista" },
        { "@type": "City", name: "Embu-Guaçu" },
        { "@type": "City", name: "São Lourenço da Serra" },
        { "@type": "City", name: "São Paulo" },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://dedetizadoramaringa.com.br/desratizacao",
      url: "https://dedetizadoramaringa.com.br/desratizacao",
      name: "Desratização: controle de ratos | Dedetizadora Maringá",
      inLanguage: "pt-BR",
      about: {
        "@id": "https://dedetizadoramaringa.com.br/desratizacao#servico",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: "https://dedetizadoramaringa.com.br/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Serviços",
            item: "https://dedetizadoramaringa.com.br/servicos",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Desratização",
            item: "https://dedetizadoramaringa.com.br/desratizacao",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://dedetizadoramaringa.com.br/desratizacao#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Quanto tempo leva para acabar com os ratos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depende do tipo de roedor, do tamanho da população e de quanto o ambiente oferece abrigo e comida. Alguns casos se resolvem em uma etapa; outros pedem acompanhamento. Isso é explicado no orçamento.",
          },
        },
        {
          "@type": "Question",
          name: "O rato pode morrer no forro e deixar mau cheiro?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pode acontecer, principalmente quando os ratos vivem em forros e áreas de difícil acesso. É um dos pontos considerados na escolha do método e dos locais de aplicação.",
          },
        },
        {
          "@type": "Question",
          name: "É preciso tratar o imóvel vizinho também?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ratos circulam entre imóveis. Quando a origem está no vizinho, num terreno ao lado ou na rede de esgoto, orientamos sobre os pontos de entrada a fechar e, se for o caso, sobre a conversa com o vizinho ou o condomínio.",
          },
        },
        {
          "@type": "Question",
          name: "Vocês atendem galpões, depósitos e áreas externas grandes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim. Atendemos galpões, depósitos, comércios e empresas, com dia e horário combinados com o responsável pelo local.",
          },
        },
        {
          "@type": "Question",
          name: "Quanto custa uma desratização?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depende do tipo de roedor, da área a tratar, do acesso aos locais onde eles estão e do tipo de imóvel. O orçamento é feito depois da inspeção no local.",
          },
        },
        {
          "@type": "Question",
          name: "O que informar para pedir o orçamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Onde você viu os sinais, há quanto tempo, se há animais ou crianças no imóvel, o tipo de imóvel e o bairro. Fotos das fezes ou dos estragos ajudam a preparar a inspeção.",
          },
        },
      ],
    },
  ],
};

export const DesratizacaoPage: React.FC = () => {
  usePageSEO({
    title: "Desratização: controle de ratos | Dedetizadora Maringá",
    description:
      "Desratização para casas, condomínios, comércios e galpões: ratos no forro, no telhado, no quintal e no esgoto. Empresa de Embu das Artes. Orçamento pelo WhatsApp.",
    canonical: "https://dedetizadoramaringa.com.br/desratizacao",
    ogTitle: "Desratização — Dedetizadora Maringá",
    ogDescription:
      "Controle de ratos em casas, condomínios, comércios e galpões da Grande São Paulo oeste. Orçamento pelo WhatsApp (11) 94072-4379.",
    ogImage:
      "https://dedetizadoramaringa.com.br/images/dedetizadora-maringa-desratizacao-inspecao-forro-og.jpg",
    ogImageAlt:
      "Técnico da Dedetizadora Maringá inspecionando o forro durante serviço de desratização",
    jsonLd: DESRATIZACAO_SCHEMA_JSON_LD,
  });

  const trackWhatsAppClick = (origem: string) => {
    if (typeof window !== "undefined") {
      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          event_category: "engagement",
          event_label: origem,
          wa_origem: origem,
        });
      }
      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: "whatsapp_click",
          wa_origem: origem,
        });
      }
    }
  };

  const waUrls = {
    topo: "https://wa.me/5511940724379?text=Ol%C3%A1!%20Vim%20pelo%20site%2C%20p%C3%A1gina%20Desratiza%C3%A7%C3%A3o%2C%20e%20gostaria%20de%20um%20or%C3%A7amento.",
    foto: "https://wa.me/5511940724379?text=Ol%C3%A1!%20Vim%20pelo%20site%2C%20p%C3%A1gina%20Desratiza%C3%A7%C3%A3o%2C%20e%20quero%20enviar%20fotos%20de%20sinais%20de%20ratos.",
    final:
      "https://wa.me/5511940724379?text=Ol%C3%A1!%20Vim%20pelo%20site%2C%20p%C3%A1gina%20Desratiza%C3%A7%C3%A3o%2C%20e%20quero%20falar%20com%20a%20equipe.",
  };

  return (
    <div className="dm-embu">
      {/* Navegação (breadcrumb): Início › Serviços › Desratização */}
      <nav className="dm-breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="dm-breadcrumb">
            <li>
              <Link to="/">Início</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li>
              <Link to="/servicos">Serviços</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li>
              <span aria-current="page">Desratização</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero Section (H1 · Desratização + [Foto 1] + [Botão WhatsApp — desratizacao-topo]) */}
      <section className="dm-hero" aria-labelledby="dm-h1-desratizacao">
        <div className="container">
          <div className="dm-hero__grid">
            <div>
              <div className="dm-hero__badge">
                <ShieldCheck className="w-4 h-4" />
                <span>Controle de Ratos e Roedores • Grande SP</span>
              </div>

              <h1 id="dm-h1-desratizacao" className="dm-hero__title">
                Desratização
              </h1>

              <p className="dm-hero__lead">
                Desratização é o controle de ratos e camundongos em um imóvel,
                somado ao bloqueio dos caminhos que eles usam para entrar. A
                Dedetizadora Maringá faz desratização em casas, condomínios,
                comércios, galpões e empresas de Embu das Artes e da região
                oeste e sudoeste da Grande São Paulo.
              </p>

              <div className="dm-hero__tip">
                Conte pelo WhatsApp onde você viu sinais de ratos — forro,
                telhado, quintal, cozinha, depósito — e mande fotos das fezes ou
                dos estragos, se tiver.
              </div>

              <div className="dm-hero__cta-box">
                <a
                  href={waUrls.topo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-origem="desratizacao-topo"
                  onClick={() => trackWhatsAppClick("desratizacao-topo")}
                  className="dm-wa-btn"
                >
                  <img
                    src="/images/logos/whatsapp-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 flex-shrink-0 object-contain"
                  />
                  <span>Pedir orçamento pelo WhatsApp</span>
                </a>
                <span className="dm-wa-meta">
                  <Phone
                    className="w-4 h-4"
                    style={{ color: "var(--accent-cyan)" }}
                  />
                  Peça seu orçamento pelo WhatsApp:{" "}
                  <strong>(11) 94072-4379</strong>
                </span>
              </div>
            </div>

            {/* [Foto 1] */}
            <figure className="dm-figure">
              <img
                src="/images/dedetizadora-maringa-desratizacao-inspecao-forro.webp"
                alt="Técnico da Dedetizadora Maringá inspecionando o forro durante serviço de desratização"
                width={1200}
                height={800}
                loading="eager"
                fetchPriority="high"
                className="dm-figure__img"
              />
              <figcaption className="dm-figure__caption">
                <Search
                  className="w-4 h-4"
                  style={{ color: "var(--accent-emerald)" }}
                />
                <span>
                  Inspeção técnica de forro, telhado, áreas externas e pontos de
                  acesso
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* H2 · Sinais de ratos no imóvel */}
      <section
        className="dm-section dm-section--alt"
        aria-labelledby="dm-h2-sinais"
      >
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-sinais" className="dm-section__title">
              Sinais de ratos no imóvel
            </h2>
          </div>

          <ul className="dm-signals-list">
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Fezes escuras em forros, cantos, armários e perto de alimentos.
              </span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>Fios, embalagens, madeira ou mangueiras roídos.</span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Barulho de passos ou arranhões no forro e no telhado,
                principalmente à noite.
              </span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Manchas de gordura em rodapés, muros e vigas por onde eles
                passam com frequência.
              </span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Buracos e tocas no quintal, perto de muros e calçadas.
              </span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Cães e gatos agitados, cheirando sempre o mesmo canto.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* H2 · Rato de telhado, ratazana ou camundongo */}
      <section className="dm-section" aria-labelledby="dm-h2-tipos-ratos">
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-tipos-ratos" className="dm-section__title">
              Rato de telhado, ratazana ou camundongo
            </h2>
            <p className="dm-section__intro">
              Identificar o roedor muda onde e como o controle é feito.
            </p>
          </div>

          <div className="dm-types-layout">
            <div>
              <div className="dm-types-cards">
                {/* H3 · Rato de telhado */}
                <article className="dm-service-card">
                  <div className="dm-service-card__body">
                    <div className="dm-service-card__header">
                      <div className="dm-service-card__icon">
                        <Home className="w-5 h-5" />
                      </div>
                      <h3 className="dm-service-card__title">
                        Rato de telhado
                      </h3>
                    </div>
                    <p className="dm-service-card__text">
                      Ágil e bom escalador, sobe por fios, árvores, muros e
                      tubulações. Faz ninho em forros, sótãos e telhados, e
                      costuma ser o responsável pelo barulho à noite.
                    </p>
                  </div>
                </article>

                {/* H3 · Ratazana */}
                <article className="dm-service-card">
                  <div className="dm-service-card__body">
                    <div className="dm-service-card__header">
                      <div className="dm-service-card__icon">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <h3 className="dm-service-card__title">Ratazana</h3>
                    </div>
                    <p className="dm-service-card__text">
                      Maior e mais pesada, vive no chão, na rede de esgoto e em
                      tocas cavadas no solo. Aparece em quintais, áreas
                      externas, depósitos e perto de córregos e caixas de
                      inspeção.
                    </p>
                  </div>
                </article>

                {/* H3 · Camundongo */}
                <article className="dm-service-card">
                  <div className="dm-service-card__body">
                    <div className="dm-service-card__header">
                      <div className="dm-service-card__icon">
                        <Bug className="w-5 h-5" />
                      </div>
                      <h3 className="dm-service-card__title">Camundongo</h3>
                    </div>
                    <p className="dm-service-card__text">
                      Pequeno, entra por frestas mínimas e se instala dentro de
                      casa: em armários, despensas, fundos de móveis e
                      eletrodomésticos.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            {/* [Foto 2] */}
            <figure className="dm-figure">
              <img
                src="/images/dedetizadora-maringa-sinais-roedores.webp"
                alt="Sinais de roedores encontrados durante inspeção da Dedetizadora Maringá"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="dm-figure__img"
              />
              <figcaption className="dm-figure__caption">
                <AlertTriangle
                  className="w-4 h-4"
                  style={{ color: "var(--accent-cyan-dark)" }}
                />
                <span>
                  Avaliação de trilhas, fezes, roeduras e pontos de entrada no
                  imóvel
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* H2 · Como funciona a desratização */}
      <section
        className="dm-section dm-section--alt"
        aria-labelledby="dm-h2-como-funciona"
      >
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-como-funciona" className="dm-section__title">
              Como funciona a desratização
            </h2>
          </div>

          <div className="dm-how-layout">
            <div>
              <ol className="dm-steps-list">
                <li className="dm-step-item">
                  <span className="dm-step-item__num" aria-hidden="true">
                    1
                  </span>
                  <p className="dm-step-item__text">
                    Inspeção: busca de fezes, trilhas, tocas, ninhos e pontos de
                    entrada.
                  </p>
                </li>
                <li className="dm-step-item">
                  <span className="dm-step-item__num" aria-hidden="true">
                    2
                  </span>
                  <p className="dm-step-item__text">
                    Identificação do roedor e da extensão do problema.
                  </p>
                </li>
                <li className="dm-step-item">
                  <span className="dm-step-item__num" aria-hidden="true">
                    3
                  </span>
                  <p className="dm-step-item__text">
                    Plano e orçamento, com as áreas tratadas e o método indicado
                    pelo responsável técnico.
                  </p>
                </li>
                <li className="dm-step-item">
                  <span className="dm-step-item__num" aria-hidden="true">
                    4
                  </span>
                  <p className="dm-step-item__text">
                    Controle dos roedores conforme o plano definido.
                  </p>
                </li>
                <li className="dm-step-item">
                  <span className="dm-step-item__num" aria-hidden="true">
                    5
                  </span>
                  <p className="dm-step-item__text">
                    Orientação sobre vedação e organização do ambiente, para que
                    novos ratos não encontrem caminho e abrigo.
                  </p>
                </li>
              </ol>

              <p className="dm-method-note">
                Quando o caso pede mais de uma etapa, isso é explicado e
                combinado no orçamento.
              </p>
            </div>

            <aside className="dm-how-aside">
              {/* [Botão WhatsApp — desratizacao-foto] */}
              <div className="dm-how-cta-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                    marginBottom: "0.65rem",
                  }}
                >
                  <Camera
                    className="w-6 h-6 flex-shrink-0"
                    style={{ color: "var(--accent-cyan-dark)" }}
                  />
                  <p
                    className="dm-how-cta-card__prompt"
                    style={{ marginBottom: 0 }}
                  >
                    Encontrou fezes ou estragos? Mande uma foto pelo WhatsApp.
                  </p>
                </div>

                <a
                  href={waUrls.foto}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-origem="desratizacao-foto"
                  onClick={() => trackWhatsAppClick("desratizacao-foto")}
                  className="dm-wa-btn"
                  style={{ width: "100%", marginTop: "0.75rem" }}
                >
                  <img
                    src="/images/logos/whatsapp-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 flex-shrink-0 object-contain"
                  />
                  <span>Mandar uma foto pelo WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* H2 · Vedar e organizar o ambiente faz parte do resultado */}
      <section className="dm-section" aria-labelledby="dm-h2-vedar">
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-vedar" className="dm-section__title">
              Vedar e organizar o ambiente faz parte do resultado
            </h2>
            <p className="dm-section__intro">
              Eliminar os ratos que estão no imóvel resolve o momento; impedir
              que outros cheguem é o que sustenta o resultado. Junto com o
              serviço, indicamos o que vale corrigir:
            </p>
          </div>

          <ul className="dm-signals-list">
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Telhas quebradas, vãos de beiral e aberturas no forro.
              </span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>Galhos de árvores encostando no telhado ou nos muros.</span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>Ralos sem tampa e caixas de inspeção mal fechadas.</span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>Entulho, madeira e materiais acumulados no quintal.</span>
            </li>
            <li className="dm-signal-item">
              <CheckCircle2 className="w-5 h-5 dm-signal-item__icon" />
              <span>
                Ração de animais, lixo e alimentos expostos durante a noite.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* H2 · Dedetização e desratização no mesmo atendimento */}
      <section
        className="dm-section dm-section--alt"
        aria-labelledby="dm-h2-mesmo-atendimento"
      >
        <div className="container">
          <div className="dm-about-grid">
            <div className="dm-about-prose">
              <h2 id="dm-h2-mesmo-atendimento" className="dm-section__title">
                Dedetização e desratização no mesmo atendimento
              </h2>
              <p>
                Quando o imóvel tem ratos e também baratas ou outros insetos, os
                serviços podem ser planejados juntos, com uma única avaliação e
                um orçamento que inclui os dois. Veja também a nossa dedetização
                de baratas.
              </p>
            </div>

            <aside
              className="dm-advice-box"
              aria-label="Planejamento integrado de pragas"
            >
              <div className="dm-advice-box__badge">
                <ShieldCheck className="w-4 h-4" />
                <span>Avaliação Integrada</span>
              </div>
              <p>
                Informe pelo WhatsApp todas as pragas observadas no imóvel para
                que o técnico prepare os equipamentos e produtos adequados para
                a mesma visita.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* H2 · Desratização em condomínios, comércios e galpões + [Foto 3] */}
      <section className="dm-section" aria-labelledby="dm-h2-condominios">
        <div className="container">
          <div className="dm-types-layout">
            <div className="dm-about-prose">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.75rem",
                  color: "var(--accent-cyan-dark)",
                  fontWeight: 800,
                  fontSize: "0.82rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                <Building2 className="w-4 h-4" />
                <span>Condomínios, Comércios e Galpões</span>
              </div>
              <h2 id="dm-h2-condominios" className="dm-section__title">
                Desratização em condomínios, comércios e galpões
              </h2>
              <p>
                Em condomínios, casas de lixo, garagens, jardins e casas de
                máquinas costumam concentrar o problema e precisam entrar no
                planejamento, combinado com o síndico ou a administradora. Em
                comércios de alimentos, depósitos e galpões, o controle de
                roedores costuma ser periódico, com dia e horário combinados com
                o responsável pelo local. Conheça o nosso{" "}
                <Link to="/empresas" className="dm-inline-link">
                  atendimento para empresas
                </Link>
                .
              </p>
            </div>

            {/* [Foto 3] */}
            <figure className="dm-figure">
              <img
                src="/images/dedetizadora-maringa-desratizacao-area-externa.webp"
                alt="Técnico da Dedetizadora Maringá em atendimento de desratização em área externa"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="dm-figure__img"
              />
              <figcaption className="dm-figure__caption">
                <ShieldCheck
                  className="w-4 h-4"
                  style={{ color: "var(--accent-emerald)" }}
                />
                <span>
                  Atendimento planejado em áreas externas, condomínios,
                  depósitos e galpões
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* H2 · Cuidados com crianças, animais e a saúde da família */}
      <section
        className="dm-section dm-section--alt"
        aria-labelledby="dm-h2-cuidados"
      >
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-cuidados" className="dm-section__title">
              Cuidados com crianças, animais e a saúde da família
            </h2>
          </div>

          <div className="dm-safety-grid">
            <div className="dm-safety-card">
              <p>
                Produtos para controle de roedores exigem cuidado redobrado com
                crianças e animais domésticos. Por isso, no primeiro contato,
                avise se há crianças, gestantes, idosos, cães, gatos ou outros
                animais no imóvel: o método e os locais de aplicação são
                definidos levando isso em conta, conforme orientação do
                responsável técnico.
              </p>
            </div>
            <div className="dm-safety-card">
              <p>
                Ratos podem transmitir doenças, como a leptospirose. Se
                encontrar um rato morto ou fezes, não toque com as mãos: use
                luvas ou um saco plástico e lave bem as mãos depois.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* H2 · Onde fazemos desratização */}
      <section className="dm-section" aria-labelledby="dm-h2-onde">
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-onde" className="dm-section__title">
              Onde fazemos desratização
            </h2>
          </div>

          <div className="dm-areas-box">
            <p>
              Atendemos{" "}
              <Link
                to="/dedetizadora-embu-das-artes"
                className="dm-inline-link"
              >
                Embu das Artes
              </Link>
              , Osasco, Cotia e Granja Viana e toda a região: Taboão da Serra,
              Itapecerica da Serra, Barueri e Alphaville, além de bairros das
              zonas Oeste e Sul de São Paulo. Veja todos os nossos{" "}
              <Link to="/servicos" className="dm-inline-link">
                serviços
              </Link>
              .
            </p>

            <div className="dm-cities-pills" aria-label="Cidades atendidas">
              <span className="dm-city-pill dm-city-pill--primary">
                <MapPin className="w-3.5 h-3.5" /> Embu das Artes (Sede)
              </span>
              <span className="dm-city-pill">Osasco</span>
              <span className="dm-city-pill">Cotia e Granja Viana</span>
              <span className="dm-city-pill">Taboão da Serra</span>
              <span className="dm-city-pill">Itapecerica da Serra</span>
              <span className="dm-city-pill">Barueri e Alphaville</span>
              <span className="dm-city-pill">Zona Oeste de SP</span>
              <span className="dm-city-pill">Zona Sul de SP</span>
            </div>
          </div>
        </div>
      </section>

      {/* H2 · Perguntas frequentes sobre desratização */}
      <section
        className="dm-section dm-section--alt"
        aria-labelledby="dm-h2-faq"
      >
        <div className="container">
          <div className="dm-section__header">
            <h2 id="dm-h2-faq" className="dm-section__title">
              Perguntas frequentes sobre desratização
            </h2>
          </div>

          <div className="dm-faq-list">
            <article className="dm-faq-item">
              <h3 className="dm-faq-item__question">
                <span>Quanto tempo leva para acabar com os ratos?</span>
                <HelpCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "var(--accent-cyan)" }}
                />
              </h3>
              <p className="dm-faq-item__answer">
                Depende do tipo de roedor, do tamanho da população e de quanto o
                ambiente oferece abrigo e comida. Alguns casos se resolvem em
                uma etapa; outros pedem acompanhamento. Isso é explicado no
                orçamento.
              </p>
            </article>

            <article className="dm-faq-item">
              <h3 className="dm-faq-item__question">
                <span>O rato pode morrer no forro e deixar mau cheiro?</span>
                <HelpCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "var(--accent-cyan)" }}
                />
              </h3>
              <p className="dm-faq-item__answer">
                Pode acontecer, principalmente quando os ratos vivem em forros e
                áreas de difícil acesso. É um dos pontos considerados na escolha
                do método e dos locais de aplicação.
              </p>
            </article>

            <article className="dm-faq-item">
              <h3 className="dm-faq-item__question">
                <span>É preciso tratar o imóvel vizinho também?</span>
                <HelpCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "var(--accent-cyan)" }}
                />
              </h3>
              <p className="dm-faq-item__answer">
                Ratos circulam entre imóveis. Quando a origem está no vizinho,
                num terreno ao lado ou na rede de esgoto, orientamos sobre os
                pontos de entrada a fechar e, se for o caso, sobre a conversa
                com o vizinho ou o condomínio.
              </p>
            </article>

            <article className="dm-faq-item">
              <h3 className="dm-faq-item__question">
                <span>
                  Vocês atendem galpões, depósitos e áreas externas grandes?
                </span>
                <HelpCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "var(--accent-cyan)" }}
                />
              </h3>
              <p className="dm-faq-item__answer">
                Sim. Atendemos galpões, depósitos, comércios e empresas, com dia
                e horário combinados com o responsável pelo local.
              </p>
            </article>

            <article className="dm-faq-item">
              <h3 className="dm-faq-item__question">
                <span>Quanto custa uma desratização?</span>
                <HelpCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "var(--accent-cyan)" }}
                />
              </h3>
              <p className="dm-faq-item__answer">
                Depende do tipo de roedor, da área a tratar, do acesso aos
                locais onde eles estão e do tipo de imóvel. O orçamento é feito
                depois da inspeção no local.
              </p>
            </article>

            <article className="dm-faq-item">
              <h3 className="dm-faq-item__question">
                <span>O que informar para pedir o orçamento?</span>
                <HelpCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "var(--accent-cyan)" }}
                />
              </h3>
              <p className="dm-faq-item__answer">
                Onde você viu os sinais, há quanto tempo, se há animais ou
                crianças no imóvel, o tipo de imóvel e o bairro. Fotos das fezes
                ou dos estragos ajudam a preparar a inspeção.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* H2 · Ouviu barulho no forro? Fale com a gente + [Botão WhatsApp — desratizacao-final] */}
      <section
        className="dm-final-cta"
        aria-labelledby="dm-h2-barulho-forro"
      >
        <div className="container">
          <div className="dm-final-cta__box">
            <h2 id="dm-h2-barulho-forro" className="dm-final-cta__title">
              Ouviu barulho no forro? Fale com a gente
            </h2>
            <p className="dm-final-cta__desc">
              Quanto antes os ratos são controlados, menor o estrago em fios,
              alimentos e madeira. Mande uma mensagem contando o que está
              acontecendo, e a nossa equipe orienta o próximo passo.
            </p>

            <div className="dm-final-cta__actions">
              <a
                href={waUrls.final}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-origem="desratizacao-final"
                onClick={() => trackWhatsAppClick("desratizacao-final")}
                className="dm-wa-btn"
              >
                <img
                  src="/images/logos/whatsapp-white.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 flex-shrink-0 object-contain"
                />
                <span>Pedir orçamento pelo WhatsApp · (11) 94072-4379</span>
              </a>

              <p className="dm-final-cta__alt">
                Prefere outro canal? Veja{" "}
                <Link to="/contato">outras formas de contato</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
