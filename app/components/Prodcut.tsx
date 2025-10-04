export interface ProductProps {
  name: string,
  description: string,
  price: number,
  brand: string,
}
export default function Prodcut({name, description, price, brand}: ProductProps) {
  return (
    <div>
      <div className="text-2xl font-bold gap-4 ">
        <p className="text-3xl">{name}</p>
        <p>{description}</p>
      </div>
      <p className="text-gray-300 text-center">{name}</p>
      <ul>
        <li>
          <b>description</b>: {description}
        </li>
        <li>
          <b>price</b>: {price}
        </li>
        <li>
          <b>brand</b>: {brand}
        </li>
      </ul>
    </div>
  )
}