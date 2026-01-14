// src\app\footer\footer.tsx
import React from 'react'
import Link from 'next/link'
import { FaFacebook, FaYoutube, FaShieldAlt, FaFileContract, FaUndo, FaExclamationTriangle, FaCookie, FaBuilding, FaPhone, FaQuestionCircle, FaBlog, FaGavel } from 'react-icons/fa'
import { SlSocialInstagram } from 'react-icons/sl'

function Footer() {
  return (
    <div className=' bg-amber-700 w-full  '>
      <footer className=''>
        <div className='mx-auto p-6 max-w-7xl '>
          <div className='grid grid-cols-2 lg:grid-cols-4 md:grid-cols-2 gap-6'>

            <div className=''>
              <h1 className='text-xl font-bold mt-5 text-gray-700 '>Policy</h1>
              <ul className=' space-y-3' >
                <li><Link href='/generate/privacy-policy' className='flex items-center gap-2 hover:text-white transition-colors'><FaShieldAlt size={16} />Privacy Policy Generator</Link></li>
                <li><Link href='/generate/terms-and-conditions' className='flex items-center gap-2 hover:text-white transition-colors'><FaFileContract size={16} />Terms & Conditions Generator</Link></li>
                <li><Link href='/' className='flex items-center gap-2 hover:text-white transition-colors'><FaUndo size={16} />Refund Policy Generator</Link></li>
                <li><Link href='/generate/disclaimer' className='flex items-center gap-2 hover:text-white transition-colors'><FaExclamationTriangle size={16} />Disclaimer Generator</Link></li>
                <li><Link href='/cookies-policy' className='flex items-center gap-2 hover:text-white transition-colors'><FaCookie size={16} />Cookies Policy</Link></li>
              </ul>
            </div>

            <div className=''>
              <h1 className='font-bold text-xl mt-5 text-gray-700'>Company</h1>
              <ul className=' space-y-3'>
                <li><Link href='/' className='flex items-center gap-2 hover:text-white transition-colors'><FaBuilding size={16} />About Us</Link></li>
                <li><Link href='/contact' className='flex items-center gap-2 hover:text-white transition-colors'><FaPhone size={16} />Contact Us</Link></li>
                <li><Link href='/faq' className='flex items-center gap-2 hover:text-white transition-colors'><FaQuestionCircle size={16} />FAQ</Link></li>
                <li><Link href='/blog' className='flex items-center gap-2 hover:text-white transition-colors'><FaBlog size={16} />Blog</Link></li>
              </ul>
            </div>

            <div className=''>
              <h1 className='font-bold text-xl mt-5 text-gray-700 '>Legal</h1>
              <ul className=' space-y-3 '>
                <li><Link href='/generate/privacy-policy' className='flex items-center gap-2  hover:text-white transition-colors'><FaShieldAlt size={16} />Privacy Policy</Link></li>
                <li><Link href='/generate/terms-and-conditions' className='flex items-center gap-2 hover:text-white transition-colors'><FaFileContract size={16} />Terms & Conditions</Link></li>
                <li><Link href='/refund-policy' className='flex items-center gap-2 hover:text-white transition-colors'><FaUndo size={16} />Refund Policy</Link></li>
                <li><Link href='/' className='flex items-center gap-2 hover:text-white transition-colors'><FaGavel size={16} />Disclaimer</Link></li>
              </ul>
            </div>
            


            <div className=''>
              <h1 className='text-xl font-bold mt-5 text-gray-700'>Disclaimer</h1>
              <ul className=' space-y-3'>
                <p className='text-lg  font-bold'>This tool provides general information and does not
                  constitute legal advice.</p>
              </ul>
              <div className='flex flex-1 gap-5 mt-3'>
                <a href='https://instagram.com' className='hover:text-white transition-colors'><SlSocialInstagram size={20} /></a>
                <a href='https://youtube.com' className='hover:text-white transition-colors'><FaYoutube size={20} /></a>
                <a href='https://facebook.com' className='hover:text-white transition-colors'><FaFacebook size={20} /></a>
                {/* <span>© 2026 PolicyGen. All rights reserved.</span> */}
              </div> 
              <div className=' mt-6'>
               <span className='text-gray-900 font-bold'>© 2026 PolicyGen. All rights reserved.</span>
</div>
            </div>
          </div>
        </div>


      </footer>
    </div>
  )
}

export default Footer

