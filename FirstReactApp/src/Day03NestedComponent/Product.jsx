export default function Product() {
    const Products = [
        {
            id: 1,
            name: "iPhone 15",
            price: 80000,
            category: "Mobile"
        },
        {
            id: 2,
            name: "Samsung TV",
            price: 45000,
            category: "Electronics"
        },
        {
            id: 3,
            name: "Nike Shoes",
            price: 6000,
            category: "Fashion"
        },
        {
             id: 4,
             name: "MacBook Pro",
             price: 150000,
             category: "Laptop"
        },
        { 
            id: 5,
            name: "Boat Headphones",
            price: 2500,
            category: "Accessories"
        }
    ];
    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center"
        }}>
            {
                Products.map((item) => {
                    return  (
                            <div
                                key={item.id}
                                style={{ border: "1px solid gray", margin: "10px", padding: "10px" ,background:"red"}}
                            >
                                <ul>
                                    <li>{item.name}</li>
                                    <li>{item.price}</li>
                                    <li>{item.category}</li>
                                </ul>
                            </div> 
                    )       
                })
            }
        </div>
    )
}
