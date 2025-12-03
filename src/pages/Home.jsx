import { Carousel } from 'flowbite-react';
import React from 'react';
import banner1 from '../assets/banner1.png'
import banner2 from '../assets/banner2.png'
import banner3 from '../assets/banner3.png'
// import aboutImg from '../assets/about1.png'
import { Link } from 'react-router-dom';
// import aboutImg from '../assets/tax_consulting.jpg'
import CustomTabPanel from '../components/CustomTabPanel';
import mlogo from '../assets/mlogo.jpg'

function Home() {
  return (
    <div className='bg-white'>
        <div className='h-screen min-h-screen px-4 mx-auto my-2 lg:px-12 max-w-screen-2xl'>
        <Carousel className='w-full mx-auto'>
        <div className="flex flex-col items-center justify-between gap-12 py-12 my-26 md:my-6 md:flex-row-reverse">
           <div>
              <img src= {banner1} alt="" />
           </div>
           <div className='md:w-2/2'>
               <h1 className='mb-4 text-2xl font-semibold leading-snug text-gray-500 md:w-3/4'>Lessons and insights for 8 years</h1>
               <p className='mb-4 text-base text-gray-500'>Where to grow your business as aphotographer: site or social media</p>
               <button className='btn-primary'>Register</button>
           </div>
        </div> 
        <div className="flex flex-col items-center justify-between gap-12 py-12 my-26 md:my-6 md:flex-row-reverse">
           <div>
              <img src= {banner2} alt="" />
           </div>
           <div className='md:w-2/2'>
               <h1 className='mb-4 text-2xl font-semibold leading-snug text-gray-500 md:w-3/4'>Lets Learn and Earn Money in 4 months</h1>
               <p className='mb-4 text-base text-gray-500'>Where to grow your business as aphotographer: site or social media</p>
               <button className='btn-primary'>Register</button>
           </div>
        </div> 
        <div className="flex flex-col items-center justify-between gap-12 py-12 my-26 md:my-6 md:flex-row-reverse">
           <div>
              <img src= {banner3} alt="" />
           </div>
           <div className='md:w-2/2'>
               <h1 className='mb-4 text-2xl font-semibold leading-snug text-gray-500 md:w-3/4'>Lessons and insights for 8 years</h1>
               <p className='mb-4 text-base text-gray-500'>Where to grow your business as a photographer</p>
               <button className='btn-primary'>Register</button>
           </div>
        </div> 
       </Carousel>
      </div>
      <div className='px-2 py-4 mx-auto my-2 lg:px-12 max-w-screen-2xl' id='about'>  
                <div className='flex flex-col items-center justify-between mx-auto gap-14 md-w-11/12 md:flex-row'>
                  <div className='md:w-2/5'>
                  <img src= {mlogo} alt="" className='w-auto h-auto'/>
                  </div>
                    <div className='mx-auto md:w-3/4'>
                      <h2 className='mb-2 text-4xl font-semibold text-neutralDGray md:w-5/5'>Welcome to Our Company</h2>
                      <p className='mb-5 font-medium text-start md:w-4/5 text-neutralGrey'>At MEDHAEXPERT, we specialize in delivering reliable, transparent, and timely company audit services across Nepal. Established with a vision to promote financial accountability and corporate governance, we assist businesses in maintaining compliance with national regulations while identifying opportunities for operational improvement. Our team of experienced auditors and financial professionals is committed to upholding the highest standards of integrity and precision in every engagement.
                      We work with companies of all sizes—whether you're a growing startup or an established enterprise—offering tailored audit solutions that align with your goals. From statutory audits and internal control reviews to risk assessments and financial reporting, MEDHAEXPERT ensures accuracy and efficiency at every step.
                      With a deep understanding of Nepal's business environment and regulatory landscape, we empower organizations to build trust with stakeholders and make informed decisions. At MEDHAEXPERT, your transparency is our priority. </p>
                      <button className='btn-primary'><Link to={"/about"}>Learn More</Link></button>
                    </div>
                  </div>
        </div>
      <div className='px-4 py-16 mx-auto lg:px-14 max-w-screen-2xl bg-neutral-50'id='faq'>
        <div className='items-center justify-center mx-auto flext lg:w-2/5'>
            <div className='text-center'>
                <h2 className='mb-6 text-3xl font-semibold lg:text-4xl text-neutral-800 lg:leading-snug'>
                    Do you Want to be a member.
                </h2>
                <div className='flex items-center justify-center gap-8'>
                    <button className='text-white btn-primary'>Get a Demo</button>
                </div>
            </div>
        </div>
    </div> 
    <div>
    </div> 
     <div className='px-4 py-12 mx-auto my-4 lg:px-10 max-w-screen-2xl'>
      <h2 className='mb-4 text-4xl font-semibold text-neutralDGray md:w-4/5'>Our Services</h2>
       <CustomTabPanel />
     </div>   
    </div>
  )
}

export default Home
