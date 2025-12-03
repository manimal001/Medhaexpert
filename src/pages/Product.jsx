import React from 'react'
import aboutImg from '../assets/mobilelogin.jpg'
import tesla from '../assets/tesla.png'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';

function handleClick(event) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

function Product() {
  return (
    <div className='px-8 mx-auto mt-10 py-14 md:px-14 max-w-screen-2xl'>
       {/* breadcrumbs */}
       <div className='px-4 py-4 mx-auto my-4 bg-slate-500 max-w-screen-2xl lg:px-14'>
          <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link to={'/'} underline="hover" color="inherit" className='text-white' >
          Home
        </Link>
        <Link to={'/product'}
          color="inherit" className='text-white underline'
         >
          Product
        </Link>
      </Breadcrumbs>
      </div>
       </div> 
     {/* breadcrumbs */}        
        <div className='px-8 mx-auto my-16 lg:px-14 max-w-screen-2xl' id='product'>
          <div className='flex flex-col items-center justify-between gap-12 mx-auto md-w-11/12 md:flex-row'>
            <div>
            <img src= {aboutImg} alt="" />
            </div>
              <div className='mx-auto md:w-3/5'>
                <h2 className='mb-4 text-4xl font-semibold text-neutralDGray md:w-4/5'>The unseen of spending three years at Pixelgrade</h2>
                <p className='mb-8 text-sm md:w-3/4 text-neutralGrey'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, </p>
                <button className='btn-primary'>Learn More</button>
              </div>
            </div>
        </div>
        {/* company states */}
        <div className='px-4 py-16 mx-auto my-8 lg:px-14 max-w-screen-2xl bg-neutralSilver'>
           <div className='flex flex-col items-center justify-between gap-8 md:flex-row'>
             <div className='md:w-1/3'>
              <img src= {tesla} alt="" />
             </div>
             {/* stats  */}
              <div className='mx-auto md:w-2/3'>
                <div>
                    <p className='mb-8 leading-7 md:w-4/5 text-neutralGrey'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.</p>
                    <h5 className='mb-2 text-xl font-semibold text-green-600'>John Doe</h5>
                    <p className='mb-8 text-base text-neutral-600'>British Dragon Boat Racing Association</p>
                    <div>
                        <div className='flex flex-wrap items-center gap-8'>
                            <img src="/src/assets/company1.png" alt="" className='w-10 h-10 cursor-pointer ' />
                            <img src="/src/assets/company2.png" alt="" className='w-10 h-10 cursor-pointer' />
                            <img src="/src/assets/company3.png" alt="" className='w-10 h-10 cursor-pointer' />
                            <img src="/src/assets/company4.png" alt="" className='w-10 h-10 cursor-pointer' />
                            <img src="/src/assets/company5.png" alt="" className='w-10 h-10 cursor-pointer' />
                            <img src="/src/assets/company6.png" alt="" className='w-10 h-10 cursor-pointer' />
                            <div className='flex flex-wrap items-center gap-8'>
                                <a href="/" className='text-sm text-green-600 hover:text-neutral-600'>Meet all customers
                                </a>
                                <img src="/src/assets/rightarrow.png" alt="" className='cursor-pointer' />
                            </div>
                        </div>
                    </div>
                </div>
              </div>
           </div>
        </div>
    </div>
  )
}

export default Product
