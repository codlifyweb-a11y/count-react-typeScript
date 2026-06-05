import ItemCounter from "./ItemCounter"
import MyAwosomeApp from "./MyAwosomeApp"

const Home = () => {
      const itemsProducts = [
    {  name: "Nitendo", quantity: 1 },
    {  name: "XBox", quantity: 2 },
    {  name: "Controles", quantity: 4 },
  ];
    return(
        <>
        {/* <MyAwosomeApp/> */}
        <h1>Carrito de Compras</h1>
       {itemsProducts.map(({name, quantity}) =>(
          <ItemCounter key={name} name={name} quantity={quantity}/>
        ))}
        </>
    )
}

export default Home