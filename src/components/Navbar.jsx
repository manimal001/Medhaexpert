import React, { useEffect, useState } from 'react'
import logo from  '../assets/logo.png'
// import { Link } from 'react-scroll';
import { Link } from 'react-router-dom'
import { FaBars, FaXmark } from 'react-icons/fa6';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    // set toggle menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    useEffect(() => {
        const handleScroll = () => {
            if(window.scrollY > 100){
                setIsSticky(true);
            }
            else{
                setIsSticky(false);
            }
        };
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    });
    // navigate array
     const navItems = [
       {link: "Home", path: '/'},
       {link: "Service", path: 'service'},
       {link: "About", path: 'about'},
       {link: "Product", path: 'product'},
      //  {link: "Testomonial", path: 'testomonial'},
      //  {link: "FAQ", path: 'faq'}, 
       {link: "Contact", path:'contact'},   
     ];
     

  return (
    <header className='fixed top-0 left-0 right-0 w-full mx-auto bg-white md:bg-transparent max-w-screen-2xl'>
      <nav className={`py-4 lg:px-12 px-4 ${isSticky ? "sticky top-0 left-0 right-0 border-b bg-white duration-300" : ""}`}>
      <div className='flex items-center justify-between gap-8 text-base'>
      <Link to={'/'} className='flex items-center space-x-3 text-2xl font-semibold'><img src={logo} alt="" className='items-center inline-block w-10' />
      <span className='text-[#263238]'>MedhaExpert</span></Link>  
        
        {/* nav items for large devices */}
        <ul className='hidden space-x-12 md:flex'>
          {
            navItems.map(({link, path}) => <Link to={path} spy="true" smooth="true" offset={-100}
             key={path} className='block text-base text-gray-900 cursor-pointer hover:text-gray-500 first:font-medium' >{link}</Link>)
          }  
        </ul>
        {/* btn for large devices */}
        <div className='items-center hidden space-x-10 lg:flex'>
           <Link to='/' className='items-center hidden text-gray-500 lg:flex hover:text-gray-900'>
            Login
           </Link>
           <button className='px-4 py-2 text-white transition-all duration-300 bg-gray-600 rounded hover:bg-neutralGray'>Sign up</button>
        </div>
        {/* menu btn for only mobile devices */}
        <div className='md:hidden'>
           
           <button onClick={toggleMenu} className='text-gray-500 '>
             {
               isMenuOpen ? (<FaXmark className='w-5 h-6'/>) : (<FaBars className='w-5 h-6'/>)
             }
               
           </button>
        </div>
         
      </div>
          {/* nav items for mobile device */} 
          <div className={`px-4 mt-16 space-y-4 bg-green-500 py-7 cursor-zoom-in ${ isMenuOpen ? "block fixed top-0 right-0 left-0 text-center" : "hidden"}`}>
          {
            navItems.map(({link, path}) => <Link to={path} spy="true" smooth="true" offset={-100}
             key={path} className='block py-4 text-base text-white cursor-pointer hover:bg-slate-400 first:font-medium' >{link}</Link>)
          } 
          </div>            
      </nav>
    </header>
  )
}

export default Navbar
