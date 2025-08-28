import styles from './Banner.module.css';
import minhaFoto  from '../../assets/minha_foto.jpg';
import { FaWhatsapp, FaLinkedin,FaGithubSquare  } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";



function Banner() {
   
    return (
        <div className={styles.banner}>
            <div className={styles.apresentacao}>
                <h1 className={styles.titulo}>Olá, eu sou a Roberta!</h1>
                
            <p className={styles.paragrafo}>
                Boas vindas ao meu espaço pessoal! Eu sou Roberta, estudante do curso de Análise e Desenvolvimento de Sistemas.
                 Aqui compartilho vários conhecimentos, espero que aprenda algo novo!</p>
            </div>

           

            <div className={styles.imagens}>
                
                <img
                 className={styles.minhaFoto}
                 src={minhaFoto} 

                />
            </div>
             <div className={styles.contato}>
                <p className={styles.paragrafo}>
                    -Contato- </p>
                    <a className={styles.corContato} href="https://web.whatsapp.com/">
                        <FaWhatsapp />
                    </a>
                    
                    <a className={styles.corContato} href="#">
                        <BsInstagram/></a>

                    <a className={styles.corContato} href="https://br.linkedin.com/?mcid=6821526239111716925&src=go-pa&trk=sem-ga_campid.12619604099_asid.149519181115_crid.725790844702_kw.linkedin_d.c_tid.kwd-148086543_n.g_mt.e_geo.9074154&cid=&gclsrc=aw.ds&gad_source=1&gad_campaignid=12619604099&gbraid=0AAAAABhL5JNxcJeZrvOifC5nALj428Yui&gclid=Cj0KCQjw_L_FBhDmARIsAItqgt5Crev6bI8Q97W-a3kN-rvTDLBtMqCrzEZLLE1yeXa01PSe7fB1FZYaAnH3EALw_wcB">
                        <FaLinkedin />
                    </a>

                    <a className={styles.corContato} href="https://github.com/robertaveratti">
                        <FaGithubSquare />
                    </a>
               
            </div>

        </div >
    )
}
export default Banner;