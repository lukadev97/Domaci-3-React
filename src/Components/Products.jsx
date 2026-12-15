import React, {useState} from "react";

function calculateTax(price, tax) {
    return ((price * tax) / 100) + price;
}

function Products(props) {
    const [products, setProducts] = useState({
        "iPhone 14": 1000,
        "iPhone 15": 1200,
        "Samsung S23 Ultra": 1100
    });

    const [productsName, setProductName] = useState("");
    const [productsPrice, setProductPrice] = useState(0);

    function addProduct() {
        if (productsName === "" || productsPrice === 0) {
            return;
        }

        setProducts({...products, [productsName]: productsPrice});
    }

    return (
        <>
            {Object.entries(products).map(([phone, price]) => (
                <p>phone: {phone}, price: ${price}, tax: ${calculateTax(price, props.tax)}</p>
            ))}

            <div>
                <button onClick={() => setProducts({})}>Delete products</button>
            </div>

            <div>
                <input type="text" placeholder="Product name" onInput={(event) => setProductName(event.target.value)}/>
                <input type="number" placeholder="Product price"
                       onInput={(event) => setProductPrice(Number(event.target.value))}/>

                <button onClick={addProduct}>Add product</button>
            </div>
        </>
    );
}

export default Products;