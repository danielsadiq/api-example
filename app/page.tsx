"use client";
import { useEffect, useState } from "react";
import Prodcut, { ProductProps } from "./components/Prodcut";

const baseUrl = "https://api.mockrest.com";
export default function Home() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  useEffect(() => {
    const getProducts = async () => {
      const res = await fetch(`${baseUrl}/products`);
      const data = await res.json();
      setProducts(data);
    };
    getProducts();
  }, []);

  const createProd = async () => {
    const data = {
      name: "Daniel's Product",
      description:
        "The beautiful range of Apple Naturalé that has an exciting mix of natural ingredients. With the Goodness of 100% Natural Ingredients",
      price: 920.4,
      brand: "Orn - Pfeffer",
      category: "Shoes",
      rating: 1.65,
      reviewsCount: 3120,
      stock: 785,
    };
    const res = await fetch(`${baseUrl}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (res.ok){
      console.log("Success");
      // setProducts(x => [...x, data]);
      setProducts(x => [data, ...x]);
      console.log(products[0])
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const getProd = async () => {
    try{
      const res = await fetch(`${baseUrl}/product/1234`);
      const data = await res.json();
      setProducts(x => [x, ...data]);
    }catch (err){
      console.log(err)
    }
  }

  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 space-y-12">
      <button
        className="px-6 py-2 rounded-full bg-transparent border-2 border-gray-500 cursor-pointer hover:bg-black hover:text-white transition-colors duration-500"
        onClick={createProd}
      >
        Add Product
      </button>
      {products &&
        products
          .slice(0, 6)
          .map((prod) => (
            <Prodcut
              key={prod.id && Math.random()}
              name={prod.name}
              description={prod.description}
              price={prod.price}
              brand={prod.brand}
            />
          ))}
    </div>
  );
}
