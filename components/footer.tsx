export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="ft-grid">
          <div>
            <div className="ft-logo">Oficios<span>Ya</span></div>
            <div className="ft-desc">
              {"Conectamos clientes con profesionales de oficios verificados por RENAPER. Presupuestos transparentes, chat seguro y urgencias 24/7."}
            </div>
            <div style={{ marginTop: "16px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span className="pill pill-g" style={{ fontSize: ".6rem" }}>{"🛡️ RENAPER"}</span>
              <span className="pill pill-t" style={{ fontSize: ".6rem" }}>{"🔒 Chat seguro"}</span>
              <span className="pill pill-o" style={{ fontSize: ".6rem" }}>{"🚨 Urgencias 24/7"}</span>
            </div>
          </div>
          <div>
            <div className="ft-col-t">Para clientes</div>
            <div className="ft-links">
              <a href="#">Buscar profesional</a>
              <a href="#">{"Cómo funciona"}</a>
              <a href="#">Urgencias 24/7</a>
              <a href="#">Reseñas verificadas</a>
            </div>
          </div>
          <div>
            <div className="ft-col-t">Para profesionales</div>
            <div className="ft-links">
              <a href="#">Registrarme</a>
              <a href="#planes">Ver planes</a>
              <a href="#">Verificar antecedentes</a>
              <a href="#">Mi Negocio</a>
            </div>
          </div>
          <div>
            <div className="ft-col-t">Legal</div>
            <div className="ft-links">
              <a href="#">Términos y condiciones</a>
              <a href="#">{"Política de privacidad"}</a>
              <a href="#">Contacto</a>
              <a href="#">Centro de ayuda</a>
            </div>
          </div>
        </div>
        <div className="ft-bottom">
          <div className="ft-copy">{"© 2025 OficiosYa. Todos los derechos reservados. Argentina."}</div>
          <div style={{ display: "flex", gap: "8px" }}>
            <span className="pill pill-g" style={{ fontSize: ".62rem" }}>{"✅ Verificado RENAPER"}</span>
            <span className="pill pill-o" style={{ fontSize: ".62rem" }}>{"🚨 Urgencias 24/7"}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
