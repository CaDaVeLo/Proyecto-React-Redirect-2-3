import Productos from './Productos'
import Card from './Card'
export default function Home(){
    return(
        <>
        <Productos/>
            <div className="row row-cols-1 row-cols-md-5 g-4 mt-5 px-3">
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            <Card Titulo={'Laptop hp RJ45'} Descripcion={'procesador Intel Core i5, 8 GB de RAM y 512 GB SSD.'} Precio={'$19,299'} Imagen={'laptop.png.png'}/>
            </div>
        </>
    )
}