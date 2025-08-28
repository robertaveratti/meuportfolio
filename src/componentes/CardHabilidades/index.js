import styles from './CardHabilidades.module.css'
import { PiFileHtmlFill, PiFileCssFill, PiFileJsBold } from "react-icons/pi";
import { FaReact } from "react-icons/fa6";
import { Link } from 'react-router-dom';
function CardHabilidades({ titulo, descricao, url }) {
    return (
        <section className={styles.card}>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <div className={styles.card_footer}>
                <div className={styles.card_icones}>
                    <PiFileHtmlFill />
                    <PiFileCssFill />
                    <PiFileJsBold />
                    <FaReact />
                 
                    
                </div>
            </div>
           
        </section>
    )
}
export default CardHabilidades;