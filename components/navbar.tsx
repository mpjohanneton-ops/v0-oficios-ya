"use client"

import { useState } from "react"

export function Navbar({ onOpenClientModal, onOpenProModal }: { onOpenClientModal: () => void; onOpenProModal: () => void }) {
  return (
    <nav>
      <div className="container nav-inner">
        <div className="logo">
          Oficios<span>Ya</span>
        </div>
        <div className="nav-links">
          <a href="#como-funciona">{"¿Cómo funciona?"}</a>
          <a href="#categorias">Servicios</a>
          <a href="#seguridad">Seguridad</a>
          <a href="#urgencias">Urgencias</a>
          <a href="#seguros">Seguros</a>
          <a href="#planes">Planes</a>
        </div>
        <div className="nav-cta">
          <button className="btn btn-ghost btn-sm" onClick={onOpenProModal}>
            Soy profesional
          </button>
          <button className="btn btn-primary btn-sm" onClick={onOpenClientModal}>
            Buscar profesional
          </button>
        </div>
      </div>
    </nav>
  )
}
