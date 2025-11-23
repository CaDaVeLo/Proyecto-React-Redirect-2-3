export default function Card({Titulo,Descripcion,Precio,Imagen}){
    return(
        <>
        <div className="col">
                <div className="card" style={{ width: "18rem" }}>
                <img src={Imagen} className="card-img-top" alt="..."/>
                <div className="card-body">
                    <h5 className="card-title">{Titulo}</h5>
                    <p className="card-text">{Descripcion}</p>
                    <p className="card-text">{Precio}</p>
                    <p className="card-text">Envío Gratis a todo México.</p>
                    <a href="#" className="btn btn-primary">Comprar</a>
                </div>
                </div>
        </div>
        </>
    )
}