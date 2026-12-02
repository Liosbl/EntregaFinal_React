export function traducirErrorFirebase(codigo) {
  const mensajes = {
    'auth/invalid-credential': 'El email o la contraseña no son correctos.',
    'auth/wrong-password': 'La contraseña no es correcta.',
    'auth/user-not-found': 'No hay ninguna cuenta con ese email.',
    'auth/invalid-email': 'El email no tiene un formato válido.',
    'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
    'auth/weak-password': 'La contraseña tiene que tener al menos 6 caracteres.',
    'auth/too-many-requests': 'Hubo demasiados intentos. Esperá unos minutos y probá de nuevo.',
    'auth/network-request-failed': 'No hay conexión con el servidor. Revisá tu internet.',
  }
  return mensajes[codigo] || 'Ocurrió un error inesperado. Probá de nuevo.'
}
