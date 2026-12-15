"use client";

import React, { useState } from "react";
import styles from "./VideoBanner.module.css";
import { siteContent } from "@/content/site-content";

const VIDEO_ID = "fF3gGSyuxYA";

// Capa da "revista": o vídeo só carrega quando a pessoa aperta o play
// (antes ele tocava sozinho e pesava ~1,4 MB no celular).
export default function VideoBanner() {
  const [playing, setPlaying] = useState(false);
  const { hero, authorName } = siteContent;

  return (
    <section id="banner-video" className={styles.banner} aria-label="Apresentação Grid Marketing">
      <div className={styles.cover}>
        <div className={styles.coverText}>
          <span className={styles.issue}>EDIÇÃO ESPECIAL · {hero.badge}</span>
          <p className={styles.title}>
            A MÁGICA
            <br />
            DA <span className={styles.titleRed}>EDIÇÃO</span>
          </p>
          <p className={styles.balloon}>
            Oi! Eu sou o {authorName}. {hero.subtitle}
          </p>
          <ul className={styles.services}>
            {hero.servicesList.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className={styles.panel}>
          <span className={styles.panelTag}>CAP. 00 · APRESENTAÇÃO</span>
          <div className={styles.videoBox}>
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3`}
                title="Grid Marketing - Apresentação Oficial"
                className={styles.iframe}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                className={styles.facade}
                onClick={() => setPlaying(true)}
                aria-label="Assistir ao vídeo de apresentação da Grid Marketing"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                  alt=""
                  className={styles.thumb}
                  fetchPriority="high"
                />
                <span className={styles.burst} aria-hidden="true">
                  PLAY!
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
      <p className={styles.scrollHint}>{hero.tagline}</p>
    </section>
  );
}
