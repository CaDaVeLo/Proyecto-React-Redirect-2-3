export default function Suscripcion(){
    return(
        <>
        <div className="pricing-header p-3 pb-md-4 mx-auto text-center">
          <h1 className="display-4 fw-normal text-body-emphasis">Se miembro</h1>
          <p className="fs-5 text-body-secondary">
            Suscribete a nuestras ofertas para tener beneficios, te recordamos que esto no afecta la calidad del producto, ni el tiempo de llegada del envio, sin embargo ofrecemos mejor calidad de servicio al cliente.
          </p>
        </div>
        <div className="row row-cols-1 row-cols-md-3 mb-3 text-center">
          <div className="col">
            <div className="card mb-4 rounded-3 shadow-sm">
              <div className="card-header py-3">
                <h4 className="my-0 fw-normal">Gratis</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  $0<small className="text-body-secondary fw-light">/m</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4">
                  <li>1 oferta cada semana</li>
                  <li>Envios gratis al superar la cantidad establecida</li>
                  <li>Soporte Email</li>
                  <li>Acceso a la IA</li>
                </ul>
                <button
                  type="button"
                  className="w-100 btn btn-lg btn-outline-primary"
                >
                  Iniciar Sesion
                </button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card mb-4 rounded-3 shadow-sm">
              <div className="card-header py-3">
                <h4 className="my-0 fw-normal">Pro</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  $350<small className="text-body-secondary fw-light">/m</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4">
                  <li>Ofertas diarias</li>
                  <li>5 Envios gratis al mes</li>
                  <li>Soporte Email</li>
                  <li>Acceso a la IA 4.5</li>
                  <li>1 Producto gratis cada seis meses</li>
                </ul>
                <button type="button" className="w-100 btn btn-lg btn-primary">
                  Suscribirme
                </button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card mb-4 rounded-3 shadow-sm border-primary">
              <div className="card-header py-3 text-bg-primary border-primary">
                <h4 className="my-0 fw-normal">RediVIP</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  $500<small className="text-body-secondary fw-light">/m</small>
                </h1>
                <ul class="list-unstyled mt-3 mb-4">
                  <li>Ofertas diarias</li>
                  <li>Envios gratis ilimitados</li>
                  <li>Soporte email</li>
                  <li>Acceso a la IA 4.5</li>
                  <li>1 producto gratis cada tres meses</li>
                  <li>Prioridad en pedidos anticipados</li>
                </ul>
                <button type="button" className="w-100 btn btn-lg btn-primary">
                  Suscribirme
                </button>
              </div>
            </div>
          </div>
        </div>
        </>
    )
}