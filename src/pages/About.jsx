import React from 'react'
import aboutImg from '../assets/about1.png'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';

function handleClick(event) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

function About() {
  return (  
    <div className='px-8 mx-auto mt-10 py-14 md:px-14 max-w-screen-2xl'> 
       
          <div className='px-4 py-4 mx-auto my-4 transition-all bg-slate-500 max-w-screen-3xl lg:px-14'>
            <div role="presentation" onClick={handleClick}>
          <Breadcrumbs aria-label="breadcrumb">
          <Link to={'/'} underline="hover" color="inherit" className='text-white' >
            Home
          </Link>
          <Link to={'/about'}
            className='text-white underline'
          >
            About
          </Link>
        </Breadcrumbs>
        </div>
        </div>           
        <div className='px-4 py-16 mx-auto my-8 max-w-screen-2xl lg:px-14'id='about'>
          <div className='flex flex-col items-center justify-between gap-10 mx-auto md-w-11/12 md:flex-row'>
            <div>
            <img className='w-full h-auto' src= {aboutImg} alt="" />
            </div>
              <div className='mx-auto md:w-3/5'>
                <h2 className='mb-4 text-4xl font-semibold text-neutralDGray md:w-4/5'>The unseen of spending three years at Pixelgrade</h2>
                <p className='mb-8 text-sm md:w-3/4 text-neutralGrey'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, </p>
                {/* <button className='btn-primary'>Learn More</button> */}
              </div>
            </div>
        </div>
        {/* company states */}
        <div className='px-4 py-16 mx-auto my-8 lg:px-14 max-w-screen-2xl bg-neutralSilver'>
           <div className='flex flex-col items-center justify-between gap-8 md:flex-row'>
             <div className='md:w-1/2'>
             <h2 className='mb-4 text-4xl font-semibold text-neutralDGray md:w-2/3'>Helping a local <br />
             <span className='text-green-600'>business reinvent itself</span></h2>
             <p>We reached here our hard work and dedication </p>
             </div>
             {/* stats  */}
             <div className='flex flex-col justify-around gap-12 mx-auto md:w-1/2 sm:flex-row sm:items-center'>
                <div className='space-y-8'>
                  <div className='flex items-center gap-4'>
                     <img src="/src/assets/icons/member.png" alt="" />
                     <div>
                       <h4 className='text-2xl font-semibold text-neutralDGrey'>2,343,43</h4>
                       <p>Members</p>
                     </div>
                  </div>
                  <div className='flex items-center gap-4'>
                     <img src="/src/assets/icons/group.png" alt="" />
                     <div>
                       <h4 className='text-2xl font-semibold text-neutralDGrey'>30,000</h4>
                       <p>Club</p>
                     </div>
                  </div>
                </div>
                <div className='space-y-8'>
                  <div className='flex items-center gap-4'>
                     <img src="/src/assets/icons/event.png" alt="" />
                     <div>
                       <h4 className='text-2xl font-semibold text-neutralDGrey'>2,3443</h4>
                       <p>Event Booking</p>
                     </div>
                  </div>
                  <div className='flex items-center gap-4'>
                     <img src="/src/assets/icons/payment.png" alt="" />
                     <div>
                       <h4 className='text-2xl font-semibold text-neutralDGrey'>4,54,433</h4>
                       <p>Payment</p>
                     </div>
                  </div>
                </div>
              </div> 
           </div>
        </div>
    </div>
  )
}

export default About
