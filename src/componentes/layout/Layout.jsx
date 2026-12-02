import { Outlet } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import { ToastContainer } from 'react-toastify'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="contenido">
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2500} theme="colored" />
    </div>
  )
}

export default Layout
