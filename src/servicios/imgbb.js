// Sube una imagen a ImgBB y devuelve la URL pública.
// Clase 6: se usa FormData para poder enviar archivos.
// Las fotos de los productos tienen que estar todas en ImgBB.

// Devuelve true si la URL es de ImgBB
export function esImagenDeImgbb(url) {
  if (!url) return false
  return url.startsWith('https://i.ibb.co/')
}

export async function subirImagenAImgbb(archivo) {
  const claveApi = import.meta.env.VITE_IMGBB_CLAVE_API

  if (!claveApi) {
    throw new Error('Falta la clave de ImgBB. Completá VITE_IMGBB_CLAVE_API en el archivo .env y reiniciá npm run dev.')
  }

  // ImgBB no acepta archivos SVG
  if (archivo.type === 'image/svg+xml') {
    throw new Error('ImgBB no acepta imágenes SVG. Usá una foto JPG o PNG.')
  }

  const formData = new FormData()
  formData.append('image', archivo)

  const respuesta = await fetch(`https://api.imgbb.com/1/upload?key=${claveApi}`, {
    method: 'POST',
    body: formData,
  })
  const datos = await respuesta.json()

  if (!datos.success) {
    throw new Error('ImgBB no pudo guardar la imagen. Probá con otro archivo.')
  }

  return datos.data.url
}
