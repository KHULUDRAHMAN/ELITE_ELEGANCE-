import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../Components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'}text2={'US'}/>
      </div>
        <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 '>
          <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
          <div className='flex flex-col justify-center items-start gap-6'> 
            <p className='font-semibold text-xl text-gray-600'>Our Store</p>
            <p className='text-gray-500'>📍Elite Elegance Headquarters 4123 Glimmer Avenue, <br />Rose District Los Angeles, CA 90001, USA</p>
            <p className='text-gray-500'>Tel: +1 (234) 567-8901 <br />📧 Email Us support@elite-elegance.com</p>
            <p className='text-gray-500'>🌐 Follow Us Instagram | Facebook | Pinterest <br />@EliteEleganceOfficial</p>
            <p className='font-semibold text-xl text-gray-600'>💼 Careers at Elite Elegance</p>
            <p className='text-gray-500'>Join a team where creativity meets elegance. At Elite Elegance, we’re passionate about curating timeless style and delivering exceptional service. Whether you're a fashion enthusiast, a tech-savvy strategist, or a customer care wizard—we welcome diverse talents to help shape the future of boutique e-commerce.
              <br />Learn more about our teams and job openings.
            </p>
            <button className='border border -black px-8 py-4 text-sm hover:bg-black hover:text-white transitional-all duration-500'>Explore Jobs</button>
            </div> 
  

        </div>
        <NewsletterBox/>
      
    </div>
  )
}

export default Contact
