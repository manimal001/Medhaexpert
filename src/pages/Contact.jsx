import React from 'react'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';
import { IoIosPhonePortrait } from 'react-icons/io'
import { MdMail } from 'react-icons/md'
import { IoLocationOutline } from 'react-icons/io5'
import '../components/Contact/Contact.css'; // Assuming you have a CSS file for styling

function handleClick(event) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}



function Contact () {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1dc1e63d-fa7d-4a99-94b5-1fde855d5f9b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
     <div className='px-8 mx-auto mt-10 py-14 md:px-14 max-w-screen-2xl'>
       {/* breadcrumbs */}
       <div className='px-4 py-4 mx-auto my-4 bg-slate-500 max-w-screen-2xl lg:px-14'>
          <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link to={'/'} underline="hover" color="inherit" className='text-white' >
          Home
        </Link>
        <Link to={'/contact'}
          color="inherit" className='text-white underline'
         >
          Contact
        </Link>
      </Breadcrumbs>
      </div>
       </div> 
     {/* breadcrumbs */} 
      <div id='contact' className='contact'>
        <div className="contact-title">
          <h1 className='text-center'>Contact Us </h1>
          <p className='text-gray-300'>Any Questions or Remarks? Just write us a message</p>
        </div>
         <div className='items-center text-center text-green-600 '>
             {(result)}    
         </div>   
        <div className="contact-section">
          <div className="contact-left">
            <h1>Let's talk</h1>
            <p>Have any problem? Let's work together to make it happen.</p>
            <div className="contact-details">
                <div className="contact-detail">
                    <MdMail className='w-10 h-10 text-black'/>
                    <p>medha2073@gmail.com</p>  
                </div>
                <div className="contact-detail">
                    <IoLocationOutline className='w-10 h-10 text-black'/>
                    <p> Maharajgunj-3 Panipokhari,Kathmandu </p>
                </div>
                <div className="contact-detail">
                 <IoIosPhonePortrait className='w-10 h-10 text-black'/>
                 <p>9845213606 <br/>9851231849</p> 
                </div>
            </div>
            
         </div>
         <form onSubmit={onSubmit} className="contact-right">
            <label htmlFor="">Your Name</label>
            <input type="text" placeholder='Enter Your Name' name='name' required />
            <label htmlFor="">Your Email</label>
            <input type="email" placeholder='Enter Your Email' name='email' required />
            <label htmlFor="">Write your message here</label>
            <textarea name="message" rows="8" placeholder='Enter your message' required></textarea>
            <button type='submit' className="contact-submit">Submit Now</button>
         </form>    
      </div>
      
    </div>
  </div>
    
  )
}

export default Contact