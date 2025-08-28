
import fotoSobreMim from 'assets/minha_foto.jpg';
import Styles from './SobreMim.module.css';


function SobreMim() {
    return (
       <>        
      
        
        <h3 className={Styles.subtitulo}>
           Sobre Mim...
        </h3>

        <img
        src={fotoSobreMim}
        alt="Foto de Roberta"
        className={Styles.fotoSobreMim}
       />
        <p className={Styles.paragrafo}>
            Sou uma pessoa que ama tecnologia e está sempre em busca de aprender coisas novas.
            Adoro desafios e acredito que a programação é uma ferramenta poderosa para transformar ideias em realidade.
            gosto de trabalhar em equipe e compartilhar conhecimentos com outras pessoas.
            amor viajar e conhecer novas culturas, o que me ajuda a ter uma visão mais ampla do mundo.
            dedico meu tempo livre para ler livros, assistir filmes e explorar novas tecnologias.
            estou animada para continuar minha jornada na área de tecnologia e contribuir para projetos inovadores.
            estou sempre aberta a novas oportunidades e desafios que me permitam crescer profissionalmente e pessoalmente.
            </p>
                  <p className={Styles.paragrafo}> Amo o que faço e acredito que a paixão é o que nos impulsiona a alcançar grandes coisas.
            vim de uma formação em administração, mas descobri minha verdadeira paixão pela tecnologia e decidi fazer a transição de carreira para me tornar uma desenvolvedora.
            e estou empolgada com as possibilidades que a tecnologia oferece para criar soluções inovadoras e impactar positivamente a vida das pessoas.
            e estou comprometida em continuar aprendendo e me desenvolvendo como profissional de tecnologia.
            Espero poder contribuir com minhas habilidades e conhecimentos para projetos que façam a diferença no mundo.
            </p > 
            <p className={Styles.paragrafo}>
                Mesmo com minha formação em administração, acredito que minhas habilidades de organização, planejamento e gestão de projetos serão valiosas na área de tecnologia, e estou ansiosa para aplicar esses conhecimentos em meu novo caminho profissional.
                adoro desafios e estou sempre em busca de aprender coisas novas, o que me motiva a continuar evoluindo como desenvolvedora.
                    Crio que a combinação de minha paixão pela tecnologia e minhas habilidades de administração me tornam uma profissional única e valiosa no mercado de trabalho.
                    vejo um futuro promissor na área de tecnologia e estou animada para fazer parte dessa indústria em constante evolução.
            </p>
                
       
        
        </>          
    )
}
export default SobreMim;