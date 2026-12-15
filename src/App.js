import Products from "./Components/Products";
import {useState} from "react";

function App() {
    const [newTax, setTax] = useState(25);

    return (
        <div>
            <Products tax={25}/>
            <Products tax={20}/>
            <div>
                <Products tax={newTax}/>
                <input type="number" placeholder="Tax" onInput={(event) => setTax(Number(event.target.value))}/>
            </div>
        </div>
    );
}

export default App;
