export default function Cuenta() {
  return (
    <>
      <div className="container">
        <main>
          <div className="py-5 text-center">
            <img
              className="d-block mx-auto mb-4"
              src="Usuario2.png"
              alt=""
              width="72"
              height="72"
            />
            <h1 className="h2">Cuenta</h1>
          </div>

          <div className="row g-5">
            <div className="col-md-5 col-lg-4 order-md-last">
              <h4 className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-primary">Notificaciones</span>
                <span className="badge bg-primary rounded-pill">3</span>
              </h4>

              <ul className="list-group mb-3">
                <li className="list-group-item d-flex justify-content-between lh-sm">
                  <div>
                    <h6 className="my-0">Llega en 1 semana</h6>
                    <small className="text-body-secondary">Laptop HP RJ45</small>
                  </div>
                  <span className="text-body-secondary">$12,299</span>
                </li>

                <li className="list-group-item d-flex justify-content-between lh-sm">
                  <div>
                    <h6 className="my-0">Pago Pendiente</h6>
                    <small className="text-body-secondary">Bocina Alexa</small>
                  </div>
                  <span className="text-body-secondary">$1200</span>
                </li>

                <li className="list-group-item d-flex justify-content-between lh-sm">
                  <div>
                    <h6 className="my-0">Soporte Técnico</h6>
                    <small className="text-body-secondary">Verifica que eres tú</small>
                  </div>
                </li>

                <li className="list-group-item d-flex justify-content-between bg-body-tertiary">
                  <div className="text-success">
                    <h6 className="my-0">Felicidades</h6>
                    <small>Valida el código para una recompensa</small>
                  </div>
                  <span className="text-success">F4585H41</span>
                </li>

                <li className="list-group-item d-flex justify-content-between">
                  <span>Dinero en tarjeta</span>
                  <strong>$10,000</strong>
                </li>
              </ul>

              <form className="card p-2">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Código"
                  />
                  <button type="submit" className="btn btn-secondary">
                    Validar
                  </button>
                </div>
              </form>
            </div>
            <div className="col-md-7 col-lg-8">
              <h4 className="mb-3">Dirección de facturación</h4>

              <form className="needs-validation" noValidate>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label htmlFor="firstName" className="form-label">
                      Nombre(s)
                    </label>
                    <input type="text" className="form-control" id="firstName" required />
                    <div className="invalid-feedback">
                      Valid first name is required.
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <label htmlFor="lastName" className="form-label">
                      Apellido(s)
                    </label>
                    <input type="text" className="form-control" id="lastName" required />
                    <div className="invalid-feedback">
                      Valid last name is required.
                    </div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="username" className="form-label">
                      Usuario
                    </label>
                    <div className="input-group has-validation">
                      <span className="input-group-text">@</span>
                      <input
                        type="text"
                        className="form-control"
                        id="username"
                        placeholder="Carlitos"
                        required
                      />
                      <div className="invalid-feedback">
                        Your username is required.
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="email" className="form-label">
                      Email <span className="text-body-secondary">(Opcional)</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="carlosVelarde@gmail.com"
                    />
                    <div className="invalid-feedback">
                      Please enter a valid email address.
                    </div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="address" className="form-label">
                      Dirección
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="address"
                      placeholder="1234 calle Escritores"
                      required
                    />
                    <div className="invalid-feedback">
                      Please enter your shipping address.
                    </div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="address2" className="form-label">
                      Dirección 2 <span className="text-body-secondary">(Opcional)</span>
                    </label>
                    <input type="text" className="form-control" id="address2" />
                  </div>

                  <div className="col-md-5">
                    <label htmlFor="country" className="form-label">País</label>
                    <select className="form-select" id="country" required>
                      <option value="">Escoger</option>
                      <option>México</option>
                    </select>
                    <div className="invalid-feedback">Please select a valid country.</div>
                  </div>

                  <div className="col-md-4">
                    <label htmlFor="state" className="form-label">Estado</label>
                    <select className="form-select" id="state" required>
                      <option value="">Escoger</option>
                      <option>Sinaloa</option>
                    </select>
                    <div className="invalid-feedback">Please provide a valid state.</div>
                  </div>

                  <div className="col-md-3">
                    <label htmlFor="zip" className="form-label">Zip</label>
                    <input type="text" className="form-control" id="zip" required />
                    <div className="invalid-feedback">Zip code required.</div>
                  </div>
                </div>

                <hr className="my-4" />

                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="same-address" />
                  <label className="form-check-label" htmlFor="same-address">
                    La dirección de envío es la misma
                  </label>
                </div>

                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="save-info" />
                  <label className="form-check-label" htmlFor="save-info">
                    Guardar esta información
                  </label>
                </div>

                <hr className="my-4" />

                <h4 className="mb-3">Pago</h4>

                <div className="my-3">
                  <div className="form-check">
                    <input
                      id="credit"
                      name="paymentMethod"
                      type="radio"
                      className="form-check-input"
                      defaultChecked
                      required
                    />
                    <label className="form-check-label" htmlFor="credit">
                      Tarjeta de crédito
                    </label>
                  </div>

                  <div className="form-check">
                    <input
                      id="debit"
                      name="paymentMethod"
                      type="radio"
                      className="form-check-input"
                      required
                    />
                    <label className="form-check-label" htmlFor="debit">
                      Tarjeta de débito
                    </label>
                  </div>

                  <div className="form-check">
                    <input
                      id="paypal"
                      name="paymentMethod"
                      type="radio"
                      className="form-check-input"
                      required
                    />
                    <label className="form-check-label" htmlFor="paypal">
                      PayPal
                    </label>
                  </div>
                </div>

                <div className="row gy-3">
                  <div className="col-md-6">
                    <label htmlFor="cc-name" className="form-label">Nombre de la tarjeta</label>
                    <input type="text" className="form-control" id="cc-name" required />
                    <small className="text-body-secondary">
                      Full name as displayed on card
                    </small>
                    <div className="invalid-feedback">Name on card is required</div>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="cc-number" className="form-label">Número de la tarjeta</label>
                    <input type="text" className="form-control" id="cc-number" required />
                    <div className="invalid-feedback">Credit card number is required</div>
                  </div>

                  <div className="col-md-3">
                    <label htmlFor="cc-expiration" className="form-label">Expiración</label>
                    <input type="text" className="form-control" id="cc-expiration" required />
                    <div className="invalid-feedback">Expiration date required</div>
                  </div>

                  <div className="col-md-3">
                    <label htmlFor="cc-cvv" className="form-label">CVV</label>
                    <input type="text" className="form-control" id="cc-cvv" required />
                    <div className="invalid-feedback">Security code required</div>
                  </div>
                </div>

                <hr className="my-4" />

                <button className="w-100 btn btn-primary btn-lg" type="submit">
                  Continuar
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
