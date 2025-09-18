import React, { useEffect, useState } from 'react'
import Card from '../Components/Card'

function Products() {
    // i. define url
    const baseUrl = 'https://dummyjson.com/products'

    // 4. create a state for holding product details
    const [items,setItems] = useState([])

    // 2. Define function for API fetching

    const productFetching = async () =>{
        try{
            const response = await fetch(baseUrl)
            console.log(response);
            const arrayData = await response.json()
            console.log(arrayData.products)
            setItems(arrayData.products)
        }
        catch (err){
            console.log("Error" + err)
        }
    }

    // 3. Handling the side effects - function call
    useEffect(() =>{
        productFetching()
    },[])

    console.log(items)

  return (
    <div>
      <Card products = {items}/>
    </div>
  )
}

export default Products
