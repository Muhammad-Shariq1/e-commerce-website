import React from 'react'
import Header from '../components/Header'
import mainpage  from "../assets/mainpage.png";
import Card from '../components/Card';


const MainPage = () => {
  return (
    <>
    <div>
      <Header/>
            <div className='flex justify-center gap-20 ' >
      <div className='mt-20' >
        <h1  className='font-bold text-[72px] uppercase leading-16 ' >find clothes <br /> that matches <br /> your style</h1>
        <h1 className='mt-5' >Browse through our diverse range of meticulously crafted garments, designed <br /> to bring out your individuality and cater to your sense of style.</h1>
        <button className='w-[140px] h-[60px] mt-5 mb-5 bg-[#000000] text-[#ffffff]  rounded-full  '  >Shop-Now</button>
        <div className='flex gap-4 capitalize ' >
        <h1>200+ <br /> <span  className='font-light' > international brand </span> </h1>
        <h1>2000+ <br /> <span className='font-light' > high quality product </span>  </h1>
        <h1>2000+ <br /> <span className='font-light' > happy customers </span>  </h1>
        </div>
      </div>
      <div className='h-[550px]  overflow-hidden ' >
        
       <img className='' src={mainpage} alt="hjj" />

      </div>
      </div>
      <div className='w-full h-[84px] bg-[#050203] flex  justify-evenly  flex items-center' >
        
          <h1 className='text-[#ffffff] capitalize text-[48px] '  > versace</h1>
          <h1 className='text-[#ffffff] capitalize text-[48px] '  > zara  </h1>
          <h1 className='text-[#ffffff] capitalize text-[48px] '  > gucci</h1>
          <h1 className='text-[#ffffff] capitalize text-[48px] '  > prada </h1>
          <h1 className='text-[#ffffff] capitalize text-[48px] '  > calvinklein </h1>

      </div>
    </div>
<div>
<h1 className='text-[60px]  font-bold uppercase mt-20 text-center ' >new arrival</h1>
<div  className='flex gap-20 justify-center mt-20 ' >
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
</div>
</div>

<div>
<h1 className='text-[60px]  font-bold uppercase mt-20 text-center ' >top selling</h1>
<div  className='flex gap-20 justify-center mt-20 ' >
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
  <div>
  <Card  title={"t-shirt with tape details"} rating={4} price={"12"} />
  </div>
</div>
</div>

{/* <div className='flex justify-center' >
<div className='bg-[#dcdad9] w-[1200px] rounded-4xl  h-[600px] mt-20 mb-20 ' >
<h1 className='text-[60px] mt-5 font-bold uppercase  text-center ' >top selling</h1>
<div className='bg-[#ffffff] w-[350px] rounded-4xl  h-[250px] ml-10  ' >

</div>
</div>
</div> */}
<div>
<Card  title={"Sara.m" }  review={"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."} />

<Card  title={"Sara.m" }  review={"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."} />

<Card  title={"Sara.m" }  review={"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."} />
</div>



    </>
  )
}

export default MainPage
