import styled from 'styled-components'

export const BotonPrincipal = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--color-girasol);
  color: var(--color-tinta);
  border: none;
  border-radius: 999px;
  padding: 0.75rem 1.4rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    filter: brightness(0.95);
    color: var(--color-tinta);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`

export const BotonAccion = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background-color: transparent;
  border: 1px solid var(--color-borde);
  border-radius: 999px;
  padding: 0.35rem 0.85rem;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.15s ease, color 0.15s ease;
`

export const BotonEditar = styled(BotonAccion)`
  border-color: var(--color-musgo);
  color: var(--color-musgo-oscuro);

  &:hover {
    background-color: var(--color-musgo-oscuro);
    color: var(--color-papel);
  }
`

export const BotonEliminar = styled(BotonAccion)`
  border-color: var(--color-error);
  color: var(--color-error);

  &:hover {
    background-color: var(--color-error);
    color: #fff;
  }
`

export const ItemGestion = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--color-borde);
  background-color: var(--color-papel);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #f3f7ec;
  }
`

export const InfoGestion = styled.div`
  flex: 1 1 200px;

  strong {
    display: block;
    font-family: var(--fuente-titulos);
    font-size: 1.05rem;
  }

  span {
    color: var(--color-musgo-oscuro);
    font-size: 0.9rem;
  }
`

export const MiniaturaGestion = styled.img`
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 10px;
  background: var(--color-salvia);
`

export const Panel = styled.div`
  background: var(--color-papel);
  border: 1px solid var(--color-borde);
  border-radius: 18px;
  padding: 1.5rem;
`
