import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Inicio from './paginas/Inicio';
import Menu from './componentes/Menu';
import Rodape from 'componentes/Rodape';
import SobreMim from 'paginas/SobreMim';
import Projeto from 'paginas/Projeto'; 
import ImagemFundo from 'componentes/ImagemFundo';
import Habilidades from 'paginas/Habilidades';







function AppRoutes() {
  return (
    
    <BrowserRouter>
   
    <Menu/>
    <ImagemFundo />
    
      <Routes>
     
          <Route path="/" element={<Inicio />} />
          <Route path="sobremim" element={<SobreMim/>} />
          <Route path="projetos" element={<Projeto/>} /> 
          <Route path="habilidades" element={<Habilidades/>} />
         
    

      </Routes>
    <Rodape/>
    
    </BrowserRouter>

  )
  
}
export default AppRoutes;
