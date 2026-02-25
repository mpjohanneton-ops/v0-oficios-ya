import { RevealWrapper } from "./reveal-wrapper"

export function Security() {
  return (
    <section className="section bg2-section" id="seguridad">
      <div className="container">
        <div className="two-col">
          <RevealWrapper>
            <div className="sec-badge">
              <div className="sb-icon">{"🛡️"}</div>
              <div>
                <div className="sb-title">{"Verificación RENAPER"}</div>
                <div className="sb-sub">{"Registro Nacional de Reincidencia · República Argentina"}</div>
              </div>
            </div>
            <h2 className="col-h2">{"El único servicio"}<br />{"donde sabés quién"}<br />{"entra a tu casa"}</h2>
            <p className="col-p">{"Cada profesional en OficiosYa pasó por verificación manual. No es autocheck — nuestro equipo revisa el certificado QR oficial, confirma identidad y valida emisión menor a 6 meses."}</p>
            <div className="vsteps">
              {[
                { n: "1", t: "El profesional tramita el certificado RENAPER", d: "Gratuito, online en 5 minutos desde argentina.gob.ar o app Mi Argentina." },
                { n: "2", t: "Sube el PDF con código QR oficial", d: "El sistema valida automáticamente la autenticidad del documento." },
                { n: "3", t: "Nuestro equipo verifica manualmente en 48hs", d: "QR, nombre, DNI y fecha de emisión. Sin excepción." },
                { n: "4", t: "Renovación cada 6 meses obligatoria", d: "El perfil se suspende automáticamente si el certificado vence." },
              ].map((s) => (
                <div key={s.n} className="vstep">
                  <div className="vn">{s.n}</div>
                  <div>
                    <div className="vt">{s.t}</div>
                    <div className="vd">{s.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </RevealWrapper>
          <RevealWrapper style={{ transitionDelay: ".15s" }}>
            <div className="cert">
              <div className="cert-head">
                <div className="cert-logo-ic">{"🏛️"}</div>
                <div>
                  <div className="cert-title">Certificado de Antecedentes Penales</div>
                  <div className="cert-subtitle">{"Ministerio de Justicia y DDHH · Argentina"}</div>
                </div>
              </div>
              <div className="cert-qr">{"📱"}</div>
              <div className="cfield"><div className="cfield-lbl">Apellido y nombres</div><div className="cfield-val">{"RAMÍREZ, Carlos Alberto"}</div></div>
              <div className="cfield"><div className="cfield-lbl">{"Número de documento"}</div><div className="cfield-val">DNI 28.441.190</div></div>
              <div className="cfield"><div className="cfield-lbl">{"Fecha de emisión"}</div><div className="cfield-val">15 de noviembre de 2024</div></div>
              <div className="cfield"><div className="cfield-lbl">Resultado</div><div className="cfield-val">SIN ANTECEDENTES PENALES</div></div>
              <div className="cert-ok">
                <div className="cert-ok-dot" />
                <div className="cert-ok-text">{"✅ Verificado por OficiosYa — Válido hasta 15/05/2025"}</div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
