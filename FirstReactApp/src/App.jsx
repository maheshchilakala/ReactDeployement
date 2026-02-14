

import React1 from './Day01/React1'

//import Image from "../Image"
import MultiMedia from "./Day04MuliMedia/MultiMedia"

import Courses from "./ComponentsTypes03/Courses"
import Department from "./ComponentsTypes03/Department"
import Footer from "./ComponentsTypes03/Footer"
import Header from "./ComponentsTypes03/Header"
import Product from "./Day03NestedComponent/Product"

import Task1 from "./Day02Styling/Task1"

function App() {
  return (
    <>
      <React1/>
     <Task1/>
      <Header/>
     <Department/>
     <Courses/>
     <Footer/> 
     <Product/> 
     {/* <Image/> */}
    <MultiMedia/>
    </>
  )
}

export default App
