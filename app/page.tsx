import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import { ContactButton } from "../components/Contact";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero peludo-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Cuidado e higiene animal" />
          <Photo />
        </div>
      </section>
      <section className="section wrap editorial">
        <p className="eyebrow">Cuidado que aparece</p>
        <h2>Para sair leve, limpo e ainda mais peludo.</h2>
        <p>
          Consulte as opções de banho e estética e converse sobre o cuidado
          mais adequado para o momento do seu pet.
        </p>
      </section>
      <section className="section wrap editorial">
        <Heading title="Cuidado em cada etapa" description={business.intro} />
        <ContactButton>Consultar cuidados</ContactButton>
      </section>
      <OfferGrid title="Banho e estética" />
      <Steps title="Como combinar o atendimento" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
