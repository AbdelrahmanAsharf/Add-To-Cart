import React from "react";
import ItemCard from "./ItemCard";
import date from "./date";
const Home = () => {
    return (
        <div>
            <h3 className="text-center mt-3">All items</h3>
            <section className="py-4 container">
                <div className="row justify-content-center">
                    {date.productdate.map((item, index) => {
                        return (
                        <ItemCard
                        img={item.img}
                        title={item.title}
                        desc={item.desc}
                        price={item.price}
                        item = {item}
                        key={index}
                        />
                        )
                    })}
                </div>
            </section>
        </div>
    )
}

export default Home
