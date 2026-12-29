import Icon from './Icon'
import './withdrawal.css'

export const WITHDRAWAL_PATH = '/arrepentimiento'
const preview = import.meta.env.VITE_LEGAL_PREVIEW === '1'
const whatsappMessage = 'Hola, Malten. Quiero ejercer mi derecho de arrepentimiento respecto de una compra.\nPedido o producto: \nFecha de confirmación o entrega (si la tengo): '
const requestUrl = 'https://wa.me/59899999101?text=' + encodeURIComponent(whatsappMessage)

export function WithdrawalLink({ compact = false }) {
  return <a className={compact ? 'withdrawal-link withdrawal-inline' : 'withdrawal-link'}
    href={WITHDRAWAL_PATH}><Icon name="undo" />Botón de arrepentimiento</a>
}

export default function Withdrawal() {
  return <section className="section-wrap withdrawal-page">
    <p className="eyebrow">Atención al consumidor</p>
    <h1>Botón de arrepentimiento</h1>
    <p className="withdrawal-lead">Si contrataste un producto o servicio a distancia con Malten 3D Lab, podés ejercer tu derecho de arrepentimiento cuando corresponda según la normativa uruguaya.</p>
    {preview && <p className="withdrawal-preview"><strong>Vista previa privada · No se enviarán solicitudes.</strong> Domicilio comercial confirmado. Esta demostración no tramita solicitudes.</p>}
    <div className="withdrawal-layout">
      <div className="withdrawal-panel">
        <h2>Solicitá el arrepentimiento</h2>
        <p>Comunicá tu decisión por WhatsApp o por otro medio que permita dejar constancia. No tenés que explicar el motivo. Si tenés el número de pedido, indicarlo nos ayuda a encontrarlo; no es obligatorio.</p>
        <a href={requestUrl} target="_blank" rel="noopener noreferrer" className="button primary withdrawal-action" onClick={preview ? event => { event.preventDefault(); document.getElementById('withdrawal-example').showModal() } : undefined}><Icon name="whatsapp" />Solicitar por WhatsApp</a>
        <p className="withdrawal-hint">El enlace prepara un mensaje; para comunicar tu solicitud tenés que enviarlo. Conservá el comprobante del envío.</p>
        {preview && <dialog id="withdrawal-example" className="withdrawal-example" aria-labelledby="withdrawal-example-title">
          <h2 id="withdrawal-example-title">Ejemplo de solicitud</h2><p>Así se abriría el mensaje. No se ha enviado nada.</p>
          <pre>{whatsappMessage}</pre>
          <form method="dialog"><button className="button primary">Cerrar ejemplo</button></form>
        </dialog>}
      </div>
      <div className="withdrawal-panel">
        <h2>¿Qué compras incluye?</h2>
        <p>Desde el 1 de enero de 2027, en las compras a distancia alcanzadas por el derecho de arrepentimiento, disponés de <strong>10 días corridos</strong> a partir de la formalización del contrato, de la entrega del producto o del inicio del servicio, a tu elección. Las compras anteriores se rigen por la normativa aplicable a su contratación.</p>
        <p>El producto se devuelve sin uso y en el estado recibido, salvo lo necesario para comprobarlo. Restituiremos inmediatamente lo abonado cuando corresponda y gestionaremos la devolución o cancelación del pago con tarjeta, de acuerdo con la ley. Si el servicio ya se prestó en parte, se aplica lo previsto en la normativa.</p>
        <p>Si no se te informó este derecho por escrito en la documentación contractual, la ley prevé su ejercicio sin el límite ordinario de plazo, sujeto a las condiciones legales.</p>
        <h3>Encargos hechos a medida</h3>
        <p>La excepción legal incluye productos confeccionados según tus especificaciones o claramente personalizados. Un modelo estándar no queda exceptuado solo por imprimirse tras el pedido. Tus derechos por defectos o incumplimientos se mantienen.</p>
      </div>
    </div>
    <aside className="withdrawal-provider"><strong>Proveedor: Malten 3D Lab</strong><p>Domicilio: Continuación Otegui 896, Minas, Lavalleja, Uruguay</p><p>WhatsApp: +598 99 999 101</p><a href="https://www.impo.com.uy/bases/leyes/20531-2026/108" target="_blank" rel="noopener noreferrer">Ley 20.531, artículo 108</a> · <a href="https://www.impo.com.uy/bases/leyes/17250-2000/16_BIS" target="_blank" rel="noopener noreferrer">Ley 17.250, artículo 16-BIS</a></aside>
    <a className="hero-catalog-link" href="/productos">Volver al catálogo</a>
  </section>
}
