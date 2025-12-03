import React from 'react'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';

function handleClick(event) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

function Service() {
  const Service = [
    {
      id: 1,
      title: 'Tax Consulting',
      description: 'Tax laws are complex and tax planning is contentious.We help companies to identify and reduce tax risks.Understand and meet their complience obligations,implement tax strategies that complement your business and operational objectives,resolve disagreements with tax authorities when they arise and manage tax accounting and reporting issues and design of best in class tax functions.',
      image: '/src/assets/membership.png'
    },
    {
      id: 2,
      title: 'Tax Planning',
      description: '1.Tax filing 2.Tax Reporting & Strategy 3.Tax controversy & dispute resolution 4.Tax policy & administration 5.Transfer Pricing 6.Tax code of conduct',
      image: '/src/assets/association.png'
    },
    {
      id: 3,
      title: 'Clubs And Groups',
      description: 'Our membership management software provides full automation of membership renewals and paymanets.',
      image: '/src/assets/group.png'
    },
  ]

  return (
    <div className='px-8 mx-auto mt-10 py-14 md:px-14 max-w-screen-2xl' id='service'>
       {/* breadcrumbs */}
       <div className='px-4 py-4 mx-auto my-4 bg-slate-500 max-w-screen-2xl lg:px-14'>
          <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link to={'/'} underline="hover" color="inherit" className='text-white' >
          Home
        </Link>
        <Link to={'/service'}
          color="inherit" className='text-white underline'
         >
          Service
        </Link>
      </Breadcrumbs>
      </div>
       </div> 
     {/* breadcrumbs */}        
      
      {/* services card */}
      <div className='mx-auto mt-20 text-center md:1/2'>
      <h2 className='mb-2 text-4xl font-semibold text-gray-500'>Our Services</h2>
      <p className='text-gray-500'>We work to minimize your Tax burden</p>
      </div>
      {/* cards */}
      <div className='grid grid-cols-1 gap-12 mx-auto mt-14 lg:grid-cols-3 md:grid-cols-2 md:w-11/12'>
        
         {
           Service.map(service => <div key={service.id} className='px-4 py-8 text-center md:w-[300px] mx-auto md:h-90 rounded-md shadow cursor-pointer hover:-translate-y-5 hover:border-b-4 hover:border-indigo-700 transition-all duration-300 flex items-center justify-center h-full'>
            <div>
              <div className='bg-[#E8F5E9] mb-4 h-14 w-14 mx-auto rounded-tl-3xl rounded-br-3xl'>
               <img src={service.image} alt="" className='-ml-5'/>                
              </div>
               <h4 className='px-2 mb-2 text-2xl font-bold text-neutralDGrey'>{service.title}</h4>
               <p className='text-sm font-semibold text-neutralGray'>{service.description}</p>
            </div>      
           </div>)
         }   
      </div><div className='my-8 text-center'>
        <h2 className='mb-2 text-4xl font-semibold text-gray-500'>Our Clients</h2>
         <p className='text-gray-500'>We have benn working with some Fortune 500+</p>

         {/* company logo */}   
         <div className='flex flex-wrap items-center justify-between gap-8 my-12'>
              <img src="/src/assets/company1.png" alt="" />
              <img src="/src/assets/company2.png" alt="" />
              <img src="/src/assets/company3.png" alt="" />
              <img src="/src/assets/company4.png" alt="" />
              <img src="/src/assets/company5.png" alt="" />
              <img src="/src/assets/company6.png" alt="" />
         </div>
      </div>  
      
    </div>
  )
}

export default Service
