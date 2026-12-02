import { Routes, Route } from 'react-router-dom'
import Layout from './componentes/layout/Layout'
import RutaProtegida from './componentes/RutaProtegida/RutaProtegida'
import Inicio from './paginas/Inicio'
import Productos from './paginas/Productos'
import DetalleProducto from './paginas/DetalleProducto'
import Carrito from './paginas/Carrito'
import Nosotros from './paginas/Nosotros'
import Contacto from './paginas/Contacto'
import Login from './paginas/Login'
import Registro from './paginas/Registro'
import Perfil from './paginas/Perfil'
import Gestion from './paginas/Gestion'
import Cupones from './paginas/Cupones'
import NoEncontrada from './paginas/NoEncontrada'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route
          path="/perfil"
          element={
            <RutaProtegida>
              <Perfil />
            </RutaProtegida>
          }
        />
        <Route
          path="/gestion"
          element={
            <RutaProtegida>
              <Gestion />
            </RutaProtegida>
          }
        />
        <Route
          path="/cupones"
          element={
            <RutaProtegida soloAdmin>
              <Cupones />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
