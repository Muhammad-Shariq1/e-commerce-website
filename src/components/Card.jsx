import React from 'react'


const Card = ( {title , rating, price, review} ) => {
  return (
    <>
      <div className='w-[250px] h-[250px] rounded-3xl bg-[#dcdad9]' >
<img src="" alt="" />
      </div>
      <h1 className='capitalize' >
        {title}
        <h1 className='capitalize  w-[250px]  font-light '  >
          {review}
        </h1>
      </h1>
      <h1 className='capitalize' >
         rating = {rating}/5
      </h1>
      <h1>
       {price}
      </h1>
    
    </>
  )
}

export default Card
