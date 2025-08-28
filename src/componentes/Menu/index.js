import { use } from 'react';
import styles from './Menu.module.css';
import MenuLink from '../MenuLink';

function Menu () {
   
   
    return (
        <header className={styles.cabecalho}>
            <nav className={styles.navegacao}>
                
                <MenuLink  to="/">Inicio</MenuLink>
                <MenuLink  to="/sobremim">Sobre Mim</MenuLink>
                <MenuLink  to="/projetos">Projetos</MenuLink>
                <MenuLink  to="/habilidades">Habilidades</MenuLink>
            </nav>
        </header>
    )
}
export default Menu;