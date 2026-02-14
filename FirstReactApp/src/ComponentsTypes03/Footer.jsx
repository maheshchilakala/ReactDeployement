import React,{Component} from "react";
class Footer extends Component{
    
    render(){
        // const a=[1,2,3,4,5]
        const products=[
            {
            pname:"Releame",
            pid:1,
            pprice:20000,
            prating:3
            }
            ,{
            pname:"Apple",
            pid:2,
            pprice:100000,
            prating:4
            },
            {
             pname:"One-Plus",
            pid:3,
            pprice:50000,
            prating:4
            }]
        
        return(
            <>      
             {/* <h1>{a.map((item)=>{
                return <h1>{item}</h1>
            })
            } 
            </h1> */}
            
            {
              products.map((product)=>{
                return <>
                <h4>Product Name:{product.pname}</h4>
                <h4>Product Id:{product.pid}</h4>
                <h4>Product Price :{product.pprice}</h4>
                <h4                                         >Product Rating :{product.prating}</h4>
                    </>
              })  
            }
           
            <i>Acadamic Year : 2025-2026,  Email:maheshchilakala112@gmail.com,</i>
            </>
        )
    }
} 
export default Footer;