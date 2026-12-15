import React from "react";
import Image from "next/image";
import styles from "./SobreMimV2.module.css";
import { siteContent } from "@/content/site-content";

export default function SobreMimV2() {
  const { about } = siteContent;

  return (
    <section id="sobre" className={styles.section}>
      <div className={styles.contentInner}>
        <div className={styles.titleContainer}>
          <span className={styles.chapterTag}>CAPÍTULO 2</span>
          <h2 className={styles.sectionTitle}>SOBRE MIM</h2>
        </div>

        <h3 className={styles.headline}>{about.title}</h3>

        <div className={styles.layout}>
          {/* Vinheta: A Criação de Adão */}
          <figure className={styles.vignette}>
            <Image
              src="/imagens de obras para o background/imagens pro site/obra-2026-09-01-235227.png"
              alt="Inspiração clássica: A Criação de Adão"
              fill
              sizes="(max-width: 1240px) 100vw, 1200px"
              className={styles.vignetteImg}
            />
            <figcaption className={styles.caption}>INSPIRAÇÃO CLÁSSICA</figcaption>
          </figure>

          <div className={styles.editorialBody}>
            <div className={styles.column}>
              <p className={styles.paragraph}>
                <span className={styles.firstLetter}>F</span>
                {about.paragraphs.attention}
              </p>
              <p className={styles.paragraph}>{about.paragraphs.interest}</p>
            </div>

            <div className={styles.column}>
              <p className={styles.paragraph}>
                <span className={styles.firstLetter}>M</span>
                {about.paragraphs.differentiator}
              </p>
              <div className={styles.highlightBox}>{about.paragraphs.desire}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
