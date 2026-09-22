import styles from "./Partners.module.css";

const PARTNERS = [
  {
    name: "CM Advocacia Militar",
    logo: "/assets/Cm.png",
    url: "https://cmadvocaciamilitar.com.br/",
    address: "R. da Mouraria, 28 - 1ª andar - Nazaré, Salvador - BA, 40240-900",
  },
];

const INSTITUTIONS = [
  {
    name: "OAB/BA",
    label: "Ordem dos Advogados do Brasil – Seccional Bahia",
    logo: "/assets/oab.png",
    url: "https://www.oab-ba.org.br/",
  },
  {
    name: "MPBA",
    label: "Ministério Público do Estado da Bahia",
    logo: "/assets/mpba.jpg",
    url: "https://www.mpba.mp.br/",
  },
  {
    name: "TJBA",
    label: "Tribunal de Justiça do Estado da Bahia",
    logo: "/assets/tjba.png",
    url: "https://www.tjba.jus.br/portal/",
  },
];

export default function Partners() {
  return (
    <section className={`${styles.partnersSection} bg-texture-light`}>
      <div className="container">

        {/* Parceiros */}
        <h2 className={styles.title}>Parceiros</h2>
        <div className={`${styles.grid} ${styles.gridSingle}`}>
          {PARTNERS.map((partner, index) => (
            <a
              key={index}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.logoItem} ${styles.linkItem}`}
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className={styles.partnerLogo}
              />
              {partner.address && (
                <span className={styles.addressTooltip}>
                  {partner.address}
                </span>
              )}
            </a>
          ))}
        </div>

        {/* Divisor */}
        <div className={styles.divider}>
          <span className={styles.dividerLabel}>Links Úteis &amp; Instituições</span>
        </div>

        {/* Instituições */}
        <p className={styles.institutionsSubtitle}>
          Acesse diretamente os portais das principais instituições jurídicas do estado da Bahia.
        </p>
        <div className={styles.institutionsGrid}>
          {INSTITUTIONS.map((inst, index) => (
            <a
              key={index}
              href={inst.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.institutionCard}
              title={inst.label}
            >
              <div className={styles.institutionLogoWrap}>
                <img
                  src={inst.logo}
                  alt={inst.name}
                  className={styles.institutionLogo}
                />
              </div>
              <div className={styles.institutionInfo}>
                <span className={styles.institutionName}>{inst.name}</span>
                <span className={styles.institutionLabel}>{inst.label}</span>
                <span className={styles.institutionLink}>Acessar portal →</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}