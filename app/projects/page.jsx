"use client";
import React from "react";
import "./projects.css";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContex";

export default function Projects() {
  const { lang } = useLanguage();
  return (
    <div className="p-container">
      <h2 className="project-title">{lang === "en" ? "My Projects" : "Mis proyectos"}</h2>

      <div className="projects-section">
        {/* Deal Hunter */}
        <div className="project">
          <p>"Deal Hunter" Next-Python-AI Agent</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/deal-hunter.png" alt="DealHunter" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/NavarroFer/deal-hunter-agent" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://agentverse.ai/agents/details/agent1qvm22vx4pv2eagdgv7eaxw96jtn76752ae9syucty2qfa9j6p0m2we9r8qm/profile" target="_blank">
                <Image
                  src="/icons/agents.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View agent profile" : "Ver perfil del agente"}
                />
              </a>
              <a href="https://deal-hunter-agent.vercel.app" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>
        {/* Xbox Games */}
        <div className="project">
          <p>"Xbox games" e-commerce</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/xboxgames.png" alt="Xbox Games" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/games-commerce" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://games.calmfire.ar/" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>

        {/* DEVCOIN */}
        <div className="project">
          <p>"Dev-Coin" crypto-wallet</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/Dev-coin.png" alt="HiveRH" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/devCoin-front" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://devcoin.calmfire.ar/" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>

        {/* MMBOT */}
        <div className="project">
          <p>"MMBOT" discord-bot</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/MMBOT.png" alt="MMBOT" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/MMBOT" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
            </div>
          </div>
        </div>

        {/* Calculadora FX */}
        <div className="project">
          <p>"Calculadora FX" Java-App</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/calc.png" alt="Calculadora FX" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/JavaFX-Calculator" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        {/* <div className="project">
          <p>"KanbanBoard" Angular-Ts-project</p>

          <div className="image-wrapper">
            <Image
              className="project-image"
              src="/projects/kanbanboard.png"
              alt="Kanban Board"
              width={350}
              height={250}
            />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/Kanban-board" target="_blank">
                <Image src="/icons/github.png" alt="github" width={30} height={30} title={lang === "en" ? "View repo" : "Ir al repositorio"} />
              </a>
              <a href="https://kanban-board.calmfire.ar/" target="_blank">
                <Image src="/icons/external_link.png" alt="live" width={26} height={26} title={lang === "en" ? "View site" : "Ver la pagina"}/>
              </a>
            </div>
          </div>
        </div> */}
        {/* Bibliotech */}
        <div className="project">
          <p>"Bibliotech" JS - University Project</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/Bibliotech.png" alt="Bibliotech" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/Bibliotech-Gestor-de-libros" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://bibliotech.calmfire.ar/" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>
        {/* Portfolio BoosterPack */}
        <div className="project">
          <p>"Portfolio BoosterPack" Next-Js-project</p>

          <div className="image-wrapper">
            <Image
              className="project-image"
              src="/projects/portfolio.png"
              alt="Portfolio Boosterpack"
              width={350}
              height={250}
            />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/Portfolio-boosterpack" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://victor-herrera-v1.calmfire.ar/" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>

        {/* HiveRH */}
        <div className="project">
          <p>"HiveRH-Front" TypeScript-Angular-project</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/hiverhfront.png" alt="HiveRH" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/HiveRH-front" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://hive-rh.calmfire.ar/" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>
        {/* HiveRH */}
        <div className="project">
          <p>"HiveRH-API" Java-Springboot-project</p>

          <div className="image-wrapper">
            <Image className="project-image" src="/projects/hiverh.png" alt="HiveRH" width={350} height={250} />

            <div className="picon-section">
              <a href="https://github.com/VictorM-Herrera/HiveRH" target="_blank">
                <Image
                  src="/icons/github.png"
                  alt="github"
                  width={30}
                  height={30}
                  title={lang === "en" ? "View repo" : "Ir al repositorio"}
                />
              </a>
              <a href="https://hiverh.calmfire.ar/swagger-ui/index.html" target="_blank">
                <Image
                  src="/icons/external_link.png"
                  alt="live"
                  width={26}
                  height={26}
                  title={lang === "en" ? "View site" : "Ver la pagina"}
                />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
