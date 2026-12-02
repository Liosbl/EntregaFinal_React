function TarjetaEquipo({ nombre, email, puesto, foto }) {
  return (
    <article className="tarjeta-equipo">
      <img src={foto} alt={`Foto de ${nombre}`} className="tarjeta-equipo-foto" />
      <div>
        <h3>{nombre}</h3>
        <p className="tarjeta-equipo-puesto">{puesto}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </article>
  )
}

export default TarjetaEquipo
