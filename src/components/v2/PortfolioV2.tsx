"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./PortfolioV2.module.css";
import { portfolioItems } from "@/content/portfolio-items";
import { featuredItems } from "@/content/featured-items";
import { PortfolioItem } from "@/types";

import SmartVideoPlayer from "@/components/ui/SmartVideoPlayer";

interface PortfolioV2Props {
  selectedProject?: PortfolioItem | null;
  onSelectProject?: (item: PortfolioItem | null) => void;
}

// Vídeos a partir deste número ganham a estrela "NOVO!" (atualize a cada lote novo)
const NEW_FROM = 39;

export default function PortfolioV2({ selectedProject: externalSelected, onSelectProject }: PortfolioV2Props) {
  const [internalSelected, setInternalSelected] = useState<PortfolioItem | null>(null);

  const selectedItem = externalSelected !== undefined ? externalSelected : internalSelected;

  const handleOpen = (item: PortfolioItem) => {
    if (onSelectProject) {
      onSelectProject(item);
    } else {
      setInternalSelected(item);
    }
  };

  const handleClose = () => {
    if (onSelectProject) {
      onSelectProject(null);
    } else {
      setInternalSelected(null);
    }
  };

  const isWide = selectedItem?.videoAspectRatio?.replace(/\s/g, "") === "16/9";

  // Os favoritos de "Minhas Edições" (ids E1..E4) navegam entre si; o resto, pela lista do portfólio
  const navList: PortfolioItem[] = selectedItem?.id.startsWith("E")
    ? featuredItems.map((f) => f.item)
    : portfolioItems;
  const currentIndex = selectedItem ? navList.findIndex((item) => item.id === selectedItem.id) : -1;

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + navList.length) % navList.length;
    handleOpen(navList[prevIdx]);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % navList.length;
    handleOpen(navList[nextIdx]);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, currentIndex]);

  return (
    <section id="portfolio" className={styles.section}>
      <div className={styles.titleContainer}>
        <span className={styles.chapterTag}>CAPÍTULO 4</span>
        <h2 className={styles.sectionTitle}>PORTFÓLIO</h2>
        <p className={styles.balloon}>Cada Reels é um capítulo. Escolhe um quadrinho e aperta o play!</p>

      </div>

      <div className={styles.grid}>
        {portfolioItems.map((item, index) => {
          const displayNum = String(index + 1).padStart(2, "0");
          return (
            <div
              key={item.id}
              className={styles.card}
              onClick={() => handleOpen(item)}
            >
              <div className={styles.badgeNumber}>CAP. {displayNum}</div>
              {Number(item.id) >= NEW_FROM && <span className={styles.newStar}>NOVO!</span>}
              <div className={styles.playBadge}>▶</div>

              <div className={styles.posterWrapper}>
                <Image
                  src={item.poster}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 220px"
                  className={styles.posterImg}
                />
                {item.aiTag && <span className={styles.aiTag}>✦ Editado com IA</span>}
              </div>

              <div className={styles.cardTitle}>{item.title}</div>
              <div className={styles.cardCategory}>{item.category}</div>
            </div>
          );
        })}
      </div>

      {/* Modal de Vídeo Real */}
      {selectedItem && (
        <div className={styles.modalOverlay} onClick={handleClose}>
          <div
            className={`${styles.modalContent} ${isWide ? styles.modalContentWide : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={`${styles.navBtn} ${styles.prevBtn}`}
              onClick={handlePrev}
              aria-label="Vídeo anterior"
            >
              ‹
            </button>

            <button className={styles.closeBtn} onClick={handleClose} aria-label="Fechar vídeo">
              ×
            </button>

            <div className={`${styles.modalVideoWrapper} ${isWide ? styles.modalVideoWrapperWide : ""}`}>
              <SmartVideoPlayer
                src={selectedItem.video}
                poster={selectedItem.poster}
                title={selectedItem.title}
                autoplay={true}
                controls={true}
                loop={true}
              />
            </div>

            <div className={styles.modalTitle}>{selectedItem.title}</div>
            <div className={styles.modalCategory}>{selectedItem.category}</div>

            <button
              className={`${styles.navBtn} ${styles.nextBtn}`}
              onClick={handleNext}
              aria-label="Próximo vídeo"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

