"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./MinhasEdicoesV2.module.css";
import { featuredItems } from "@/content/featured-items";
import { PortfolioItem } from "@/types";

interface MinhasEdicoesV2Props {
  onSelectProject?: (item: PortfolioItem) => void;
}

export default function MinhasEdicoesV2({ onSelectProject }: MinhasEdicoesV2Props) {
  const [activeFilter, setActiveFilter] = useState("TODOS");

  const featured = featuredItems;

  return (
    <section id="minhas-edicoes" className={styles.section}>
      <div className={styles.titleContainer}>
        <span className={styles.chapterTag}>CAPÍTULO 1</span>
        <h2 className={styles.sectionTitle}>MINHAS EDIÇÕES</h2>

      </div>

      <div className={styles.subtitle}>
        <span>Edição que prende. Design que posiciona. Estratégia que transforma atenção em valor.</span>
      </div>


      <div className={styles.compositionArea}>
        <div className={styles.grid}>
          {/* Layer 1: Foto Gabriel em P&B ampliada conforme Print 2 */}
          <div className={styles.portraitCard}>
            <Image
              src="/images/gabriel-portrait.jpg"
              alt="Gabriel Garcia - Editor de Vídeo & Designer"
              width={480}
              height={640}
              className={styles.portraitImg}
            />
          </div>

          {/* Layer 3 & 4: Projetos em Destaque (Cards menores com Nomad sobrepondo ombro/cotovelo da Mona Lisa) */}
          <div className={styles.featuredGrid}>
            {featured.map((feat, index) => (
              <div
                key={feat.id}
                className={`${styles.featuredCard} ${index === 0 ? styles.nomadCard : ""}`}
                onClick={() => feat.item && onSelectProject?.(feat.item)}
              >
                <div className={styles.badgeNumber}>{feat.id}</div>
                <div className={styles.playBadge}>▶</div>
                <div className={styles.posterWrapper}>
                  <Image
                    src={feat.poster}
                    alt={feat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    className={styles.posterImg}
                  />
                  {feat.item.aiTag && <span className={styles.aiTag}>✦ Editado com IA</span>}
                </div>
                <div className={styles.cardTitle}>{feat.title}</div>
                <div className={styles.cardCategory}>{feat.category}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Layer 2: Mona Lisa com mão e braço sobrepondo a foto do Gabriel apontando para seu pescoço/rosto e cabeça sobrepondo levemente o card da Nomad */}
        <div className={styles.monaLisaContainer} aria-hidden="true">
          <Image
            src="/imagens de obras para o background/imagens pro site/monalisa-cutout-perfect.png"
            alt="Mona Lisa apontando para Gabriel Garcia"
            width={520}
            height={780}
            sizes="240px"
            className={styles.monaLisaImg}
          />
          <p className={styles.monaBalloon}>Esses são os favoritos dele!</p>
        </div>

      {/* Barra de Filtros dividida com espaço central (Print 4) */}
      <div className={styles.filterBar}>
        <div className={styles.filterGroupLeft}>
          <button
            className={`${styles.filterTab} ${activeFilter === "EDIÇÃO DE VÍDEOS" ? styles.filterTabActive : ""}`}
            onClick={() => setActiveFilter("EDIÇÃO DE VÍDEOS")}
          >
            EDIÇÃO DE VÍDEOS
          </button>
          <button
            className={`${styles.filterTab} ${activeFilter === "CRIAÇÃO DE SITES" ? styles.filterTabActive : ""}`}
            onClick={() => setActiveFilter("CRIAÇÃO DE SITES")}
          >
            CRIAÇÃO DE SITES
          </button>
        </div>

        {/* Espaço central reservado para o corpo da Mona Lisa */}
        <div className={styles.filterCenterSpacer} aria-hidden="true" />

        <div className={styles.filterGroupRight}>
          <button
            className={`${styles.filterTab} ${activeFilter === "CRIAÇÃO DE IMAGENS" ? styles.filterTabActive : ""}`}
            onClick={() => setActiveFilter("CRIAÇÃO DE IMAGENS")}
          >
            CRIAÇÃO DE IMAGENS
          </button>
          <button
            className={`${styles.filterTab} ${activeFilter === "GROWTH MARKETING" ? styles.filterTabActive : ""}`}
            onClick={() => setActiveFilter("GROWTH MARKETING")}
          >
            GROWTH MARKETING
          </button>
        </div>
      </div>

      {/* Layer 6: Masthead Monumental GRIDMARKETING com fundo vermelho sólido e texto branco */}
      <div className={styles.mastheadWrapper}>
        <h2 className={styles.mastheadText} aria-label="Grid Marketing">
          GRIDMARKETING
        </h2>
      </div>
      </div>
    </section>
  );
}
