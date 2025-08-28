// src/components/Habilidades.js
import React from "react";
import CardHabilidades from "componentes/CardHabilidades";
import Styles from "./Habilidades.module.css";


function Habilidades() {
    return (
        <div className={Styles.habilidades}>
            <h2>Habilidades</h2>
            <div className={Styles.listaHabilidades}>
                <CardHabilidades titulo="HTML" descricao="Nivel: Avançado" />
                <CardHabilidades titulo="CSS" descricao="Nivel: Avançado" />
                <CardHabilidades titulo="JavaScript" descricao="Nivel: Básico" />
                <CardHabilidades titulo="React" descricao="Nivel: Avançado" />
                <CardHabilidades titulo="Node.js" descricao="Nivel: Avançado" />
               
                <CardHabilidades titulo="Git" descricao="Nivel: Avançado" />
            </div>
        </div>
    );

}

export default Habilidades;
