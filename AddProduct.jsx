import React from 'react'
import {useForm} from 'react-hook-form'

const AddProduct = () => {
    const{register,handleSubmit,reset} =useForm()
    const onSubmit= (data)=>{
        console.log(data)
        alert('Product Added!')
        reset()
    }
    return (
        <div className='flex justify-center items-center min-h-screen bg-amber-100'>
             
                <form className='bg-white p-6 rounded-1g shadow-md w-96 space-y-4' onSubmit={handleSubmit(onSubmit)}>
                    <h2 className='text-x1 font-semibold text-center'>Add Product</h2>
                    <input placeholder='Enter Product Name'className='w-full border p-2 rounded '{...register("name")}/>
                   <input placeholder='Enter Product price 'className='w-full border p-2 rounded '{...register("price")}/>
                    <input placeholder='Enter Product image' className='w-full border p-2 rounded '{...register("image")}/>
                    <textarea placeholder='Enter Product Description'className='w-full border p-2 rounded h-24'{...register("description")}/>
                    <button className='w-full bg-amber-900 hover:bg-amber-200 text-white py-2 rounded'> Add Product</button>'

                </form>
                
            
    
        </div>
    )
}

export default AddProduct
