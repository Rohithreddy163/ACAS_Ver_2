import Img from './Img.jsx';
import SectionHeader from './SectionHeader.jsx';
import { RevealGroup, RevealItem } from '../lib/motion.jsx';

const VALUES = [
  {
    n: '01',
    title: 'Compliance & Safety',
    text: 'Every job is tested to Australian Standards and certified, with a Certificate of Electrical Safety where required.',
    image: 'value-compliance',
  },
  {
    n: '02',
    title: 'Subsidy Expertise',
    text: 'We track Solar Victoria, VEU and federal schemes, and apply every discount you’re eligible for to your quote.',
    image: 'value-subsidy',
  },
  {
    n: '03',
    title: 'Licensed Team — REC: 15747',
    text: 'A registered electrical contractor in the trade since 1971, and in renewables since 2018.',
    image: 'value-licensed',
  },
  {
    n: '04',
    title: 'Hallam & Victoria-Wide',
    text: 'Based in Hallam and working across Melbourne and Victoria, for homes and businesses.',
    image: 'value-local',
  },
];

export default function Values() {
  return (
    <section id="values" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="What we stand for"
          title="Done properly. Every time."
          lead="Four principles behind every switchboard, solar array and heat pump we put our name to."
        />

        <RevealGroup as="ul" className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-2">
          {VALUES.map((v) => (
            <RevealItem as="li" key={v.n} className="flex">
              <article className="card card-hover group flex w-full flex-col overflow-hidden">
                <div className="overflow-hidden border-b border-line bg-paper">
                  <Img
                    name={v.image}
                    alt=""
                    className="aspect-[16/9] w-full object-cover opacity-80 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 items-start gap-6 p-6 sm:p-8">
                  <span className="meta pt-1.5 tabular-nums text-brand-500">{v.n}</span>
                  <div>
                    <h3 className="h3">{v.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
