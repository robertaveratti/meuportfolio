import styles from './Card.module.css'
import { PiFileHtmlFill, PiFileCssFill, PiFileJsBold } from "react-icons/pi";
import { FaReact } from "react-icons/fa6";
import { Link } from 'react-router-dom';
function Card({ titulo, descricao, url }) {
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
            <Link to ={url}className={styles.card_botao}>Ver</Link>
        </section>
    )
}
export default Card;