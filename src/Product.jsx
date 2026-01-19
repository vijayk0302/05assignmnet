import React from 'react'

const Product = ({data}) => {
  return (
    <>
            <img src={data.images[0]} alt={data.title} />
            <p className='title'>{data.title}</p>
    </>
  )
}

export default Product;