import { Fragment } from "react";
import { Cz } from "@/components/Cz";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SIGNATORIES, SIGNATORIES_UPDATED } from "@/lib/signatories";
import { PUBLISHED_DATE, SITE_NAME } from "@/lib/site";

export default function HomePage() {
  return (
    <Cz>
      <header className="page-header">
        <div className="page-header__row">
          <h1>{SITE_NAME}</h1>
          <ThemeToggle />
        </div>
      </header>

      <p className="date">
        <time dateTime={PUBLISHED_DATE.iso}>{PUBLISHED_DATE.label}</time>
      </p>

      <div className="columns">
        <article className="appeal" id="vyzva-text" tabIndex={-1} aria-label="Text výzvy">
          <p>
            My, níže podepsaní ekonomové (s diplomem i bez, protože k přemýšlení
            o vzácných zdrojích titul není třeba), nejsme klimatologové. Fyzice atmosféry rozumí oni, jejich závěry nezpochybňujeme a obavy
            ze změny klimatu sdílíme.
          </p>

          <p>
            Zaráží nás ale, jak snadno se z ochrany klimatu stávají drahá
            opatření, která škodí ekonomice a občas i samotnému klimatu.
            Příkladem je řepka v naftě: podle modelu ze{" "}
            <a href="https://energy.ec.europa.eu/publications/land-use-change-impact-biofuels-consumed-eu_en">
              studie pro Evropskou komisi
            </a>{" "}
            z roku 2015 přidají řepkové bionaftě nepřímé změny ve využívání půdy
            víc emisí, než kolik oproti fosilní naftě ušetří. Podobně varovný je
            český solární boom z let{"\u00A0"}
            <span className="ds-nowrap">2009–2010</span>: panely zlevnily, jenže
            zákon dovoloval snížit výkupní ceny nejvýš o 5 % ročně, a tak stát
            na dvacet let zabetonoval ceny spočítané pro panely mnohem dražší.
            Jen za rok 2025 stála podpora fotovoltaiky{" "}
            <a href="https://www.ote-cr.cz/cs/statistika/statistika-poze/poskytnuta-podpora">
              30,7 miliardy korun
            </a>
            . Stejně sporné je německé vypnutí funkčních jaderných elektráren po
            Fukušimě: pod vlajkou energetické transformace jejich výpadek z
            velké části{" "}
            <a href="https://doi.org/10.1093/jeea/jvac007">
              nahradilo uhlí a dovoz elektřiny
            </a>
            .
          </p>

          <p>
            Evropské firmy podle{" "}
            <a href="https://commission.europa.eu/topics/competitiveness/draghi-report_en">
              Draghiho zprávy
            </a>{" "}
            z roku 2024 platí za elektřinu dvojnásobek až trojnásobek a za zemní
            plyn čtyřnásobek až pětinásobek cen v USA, hlavně proto, že Evropa
            nemá dost vlastních surovin. O to méně si může dovolit drahé
            regulace, které světové emise nevyřeší (EU jich vypouští{" "}
            <a href="https://publications.jrc.ec.europa.eu/repository/handle/JRC147815">
              necelých 6 %
            </a>
            ), jen zdraží život v Evropě a vyženou průmysl i s jeho emisemi
            jinam.
          </p>

          <p>
            Každou korunu lze utratit jen jednou, a proto musí klimatická
            opatření obstát i při srovnání nákladů a přínosů. Dlouhodobě
            na{"\u00A0"}to upozorňuje{" "}
            <a href="https://x.com/BjornLomborg">Bjørn Lomborg</a>. Jeho projekt{" "}
            <a href="https://netzerocostbenefit.com/">NetZeroCostBenefit.com</a>{" "}
            počítá oteplení modelem MAGICC, se kterým pracují i
            zprávy Mezivládního panelu pro změnu klimatu (IPCC), a škody bere
            jako průměr odhadů Richarda Tola a nobelisty Williama Nordhause.
            Vychází mu, že rychlý celosvětový přechod na nulové emise do roku
            2050 stojí zhruba desetkrát víc než škody, kterým do konce století
            zabrání – v přepočtu na dnešní peníze vrací asi 9 centů z každého
            dolaru. Data i kód dává ke stažení.
          </p>

          <p>
            Prosperita přitom lidi před výkyvy počasí chrání nejvíc. Od
            dvacátých let minulého století kleslo{" "}
            <a href="https://doi.org/10.1016/j.techfore.2020.119981">
              riziko úmrtí při extrémech počasí zhruba o 99 %
            </a>{" "}
            díky ekonomickému růstu, lepší infrastruktuře a adaptaci. I podle{" "}
            <a href="https://www.ipcc.ch/report/ar6/wg2/chapter/summary-for-policymakers/">
              zprávy IPCC
            </a>{" "}
            byla v letech{"\u00A0"}
            <span className="ds-nowrap">2010–2020</span> úmrtnost na povodně,
            sucha a bouře v nejzranitelnějších regionech patnáctkrát vyšší než v
            těch nejméně zranitelných. Svět mimo Evropu přejde na čistou energii
            ve velkém teprve tehdy, až výzkum a inovace vyřeší její skladování a
            zlevní ji pod cenu fosilních paliv, nejen v poledne, ale i v noci,
            za bezvětří a v průmyslu.
          </p>

          <p>
            Ekonomové nepočítají modely atmosféry a nechceme po klimatolozích,
            aby počítali modely ekonomické. Každý máme vlastní práce nad hlavu
            ve svém oboru. Politici ale o opatřeních nerozhodují ve
            vzduchoprázdnu: reagují na veřejnou debatu a výzvy, které
            klimatologové spoluutvářejí. Dává smysl sledovat závěry druhého
            oboru – my bereme vážně fyziku klimatu a oni by při volání po
            řešeních neměli přehlížet ekonomii (včetně kontrafaktuální otázky,
            co jiného by se za stejné peníze dalo udělat).
          </p>

          <p>
            Vyzýváme proto klimatology, politiky, novináře i širokou veřejnost,
            aby vedle klimatické vědy neignorovali ekonomickou realitu.
            Snaha zpomalit oteplování nesmí podkopat ekonomiku, která financuje
            inovace, levnější čistou energii i adaptaci.
          </p>
        </article>

        <aside className="join" aria-labelledby="join">
          <h2 id="join">Připojte svůj podpis</h2>
          <p>
            Pokud jste ekonom, nebo se cítíte jím být a publikujete něco, co má
            hlavu a patu, a máte zájem k této výzvě přidat svůj podpis, napište
            na e-mail v patičce a přiložte nějakou svou práci, ať si může čtenář
            udělat obrázek o vaší erudici.
          </p>
        </aside>
      </div>

      <section className="signatures" aria-labelledby="signers">
        <h2 id="signers">Podepsaní</h2>
        <p className="signatures__updated">
          (Aktualizace{" "}
          <time dateTime={SIGNATORIES_UPDATED.iso}>
            {SIGNATORIES_UPDATED.label}
          </time>
          )
        </p>
        <ul>
          {SIGNATORIES.map((signatory) => (
            <li key={signatory.name}>
              <span className="signer">{signatory.name}</span>{" "}
              <span className="affiliation">
                {signatory.links.map((item, index) => (
                  <Fragment key={item.href}>
                    {index > 0 && (
                      <>
                        {"\u00A0"}
                        <span className="sep" aria-hidden="true">
                          ·
                        </span>{" "}
                      </>
                    )}
                    <a
                      className={item.muted ? "link link--muted" : "link"}
                      href={item.href}
                    >
                      {item.label}
                    </a>
                  </Fragment>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </Cz>
  );
}
