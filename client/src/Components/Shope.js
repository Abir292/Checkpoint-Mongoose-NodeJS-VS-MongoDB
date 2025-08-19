import React from 'react'
import { useSelector } from 'react-redux'
import Productcard from './Productcard'
import Addproduct from './Addproduct'

function Shope({ping,setping}) {

    const products=useSelector((state)=>state.product.productlist)
    
  return (


    <>
    <Addproduct ping={ping} setping={setping}/>
    <div style={{display:"flex", justifyContent:"space-around" , padding:"50px", flexWrap:"wrap", gap:"1rem"}}>

{products?.map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}

    </div>
    </>
  )
}

export default Shope