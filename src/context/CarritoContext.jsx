import { createContext, useContext, useState } from 'react'

export const CarritoContext = createContext()

export const useCarrito = () => useContext(CarritoContext)

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([])
  const [cupon, setCupon] = useState(null)

  const agregarAlCarrito = (producto, cantidad) => {
    const itemEnCarrito = carrito.find((item) => item.id === producto.id)

    if (itemEnCarrito) {
      const nuevaCantidad = Math.min(itemEnCarrito.cantidad + cantidad, producto.stock)
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: nuevaCantidad } : item
        )
      )
    } else {
      setCarrito([...carrito, { ...producto, cantidad: Math.min(cantidad, producto.stock) }])
    }
  }

  const cambiarCantidad = (id, diferencia) => {
    const carritoActualizado = carrito
      .map((item) => {
        if (item.id !== id) return item
        const cantidad = Math.min(item.cantidad + diferencia, item.stock)
        return { ...item, cantidad }
      })
      .filter((item) => item.cantidad > 0)

    setCarrito(carritoActualizado)
  }

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id))
  }

  const vaciarCarrito = () => {
    setCarrito([])
    setCupon(null)
  }

  const obtenerCantidadActual = (id) => {
    const item = carrito.find((item) => item.id === id)
    return item ? item.cantidad : 0
  }

  const obtenerCantidadTotal = () => {
    return carrito.reduce((acumulado, item) => acumulado + item.cantidad, 0)
  }

  const obtenerSubtotal = () => {
    return carrito.reduce((acumulado, item) => acumulado + item.precio * item.cantidad, 0)
  }

  const obtenerDescuento = () => {
    if (!cupon) return 0
    return Math.round((obtenerSubtotal() * cupon.porcentaje) / 100)
  }

  const obtenerTotal = () => {
    return obtenerSubtotal() - obtenerDescuento()
  }

  const aplicarCupon = (cuponEncontrado) => {
    setCupon(cuponEncontrado)
  }

  const quitarCupon = () => {
    setCupon(null)
  }

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        cupon,
        agregarAlCarrito,
        cambiarCantidad,
        quitarDelCarrito,
        vaciarCarrito,
        obtenerCantidadActual,
        obtenerCantidadTotal,
        obtenerSubtotal,
        obtenerDescuento,
        obtenerTotal,
        aplicarCupon,
        quitarCupon,
      }}
    >
      {children}
    </CarritoContext.Provider>
  )
}
