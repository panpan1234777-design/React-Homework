'use client'
import Menu from "@/components/tab-bar";
import { items } from "@/components/item/data";
import CoffeeItemCard from "@/components/card/coffee-item-card";

export default function Home() {
  return (
    <>
      <Menu />
      
      <div className="grid grid-cols-3 gap-4 p-5">
        {
          items.map((i,index) =>(
            <CoffeeItemCard key={index} item={i}/>
          ))}
{/* 
            <Card name={i.name}
              description={i.description}
              price={i.price}
              category={i.category}
              state={i.state}
              className="w-<20%>"
            />)
        } */}
      </div>
    </>
  );
}