import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { VscWorkspaceTrusted } from 'react-icons/vsc'
import { AiOutlineFileProtect } from 'react-icons/ai'
import { FaFillDrip, FaLongArrowAltRight, FaBolt, FaLock, FaGlobe } from 'react-icons/fa'
import { SiGnuprivacyguard } from 'react-icons/si'
import { IoDocumentText } from 'react-icons/io5'
import { FcDocument } from 'react-icons/fc'

const page = () => {
    return (
        <div className='mx-auto max-w-7xl mt-20 p-6 '>
            <div className='flex justify-between items-center  '>
                <div className='grid lg:grid-cols-2  md:grid-cols-2 sm:grid-cols-1 gap-10 items-center'>
                    <div className=''>
                        <h1 className='font-bold text-4xl leading-tight'>Create Legal <span className='text-green-300'>Policies</span>
                            for Your Website in Seconds</h1>
                        <p className='py-6 font-bold text-2xl'> <span className='text-green-400'>Generate privacy policies,</span> terms & conditions,       │
                            │ disclaimers and more — without legal complexity. </p>
                        <p className='text-xl flex font-bold text-red-400 gap-3'> <VscWorkspaceTrusted size={30} />Trusted by developers, startups & businesses </p>
                    </div>
                    <div className='flex lg:justify-end justify-center '>
                        <Image src="/logo.png"
                            alt="public"
                            width={500}
                            height={300}
                            className='h-full h-auto max-h-72'
                        >
                        </Image>
                    </div>
                </div>

            </div>
            {/* button */}
            <div className=' flex justify-center gap-5 mt-16 mb-10 items-center'>
                <Link href="/generate/privacy-policy">
                    <button className='bg-emerald-700 px-4 py-3 rounded hover:bg-emerald-800 duration-200 font-semibold'>Generate Policy</button>
                </Link>

                <Link href="/sample/privacy-policy">
                    <button className='bg-emerald-700 px-4 py-3 rounded hover:bg-emerald-800 duration-200 font-semibold'>View Sample</button>
                </Link>
            </div>

            {/* card headline */}

            <div>
                <div className='flex justify-center rounded-b-2xl  pt-16 lg:pt-24 items-center shadow-xl/30 '>
                    <h1 className='font-bold text-3xl text-gray-700'>
                        What Legal Documents Can You Generate? <br />
                        Generate essential legal policies in seconds</h1>
                </div>
                <div className='grid items-center
                 lg:grid-cols-3 
                 md:grid-cols-3
                 sm:grid-cols-1
                py-20 gap-8'>

                    {/* card 1 */}
                    <div className='bg-gray-700 py-10 rounded-2xl px-5'>
                        <div className='flex justify-center items-center'>
                            <Image
                                alt=''
                                height={50}
                                width={50}
                                className='object-contain '
                                src={"/privacy.png"} />
                        </div>

                        <div className='text-center'>
                            <h1 className='font-bold text-xl'> privacy policy</h1>
                            <p>User data protection policy</p>
                            <Link href="/generate/privacy-policy">
                                <button className='text-red-400 mx-auto flex items-center py-2 font-bold'>
                                    generate here <FaLongArrowAltRight className='mt-1.5' /></button></Link>
                        </div>
                    </div>

                    {/* card 2 */}
                    <div className='bg-gray-700 py-10 px-5 rounded-2xl '>
                        <div className='flex justify-center items-center'>
                            <Image
                                src={"/images (12).png"}
                                alt=''
                                width={50}
                                height={50}
                                className='object-contain'
                            /></div>
                        <div className='text-center'>
                            <h1 className='text-center text-xl font-bold'>Term&Condition</h1>
                            <p>User agreement and service terms</p>
                            <Link href="/generate/terms-and-conditions">
                                <button className='text-red-400 flex py-2 mx-auto font-bold'>
                                    generate here <FaLongArrowAltRight className='mt-1.5' /></button></Link>
                        </div>
                    </div>


                    {/* card 3 */}
                    <div className='bg-gray-700 py-10 px-5 rounded-2xl'>
                        <div className=' flex justify-center items-center'>
                            <Image
                                alt=''
                                width={50}
                                height={50}
                                src={"/images .png"} />
                        </div>
                        <div className='text-center'>
                            <h1 className='text-bold text-xl font-bold'>Disclaimer</h1>
                            <p>User data protection policy</p>
                            <Link href="/">
                                <button className='text-red-400 flex  mx-auto py-3 font-bold'>
                                    generate here <FaLongArrowAltRight className='mt-1.5' /></button></Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* how to use section */}

            <div className='mx-auto mt-16 mb-10'>
                <div className='flex justify-center text-center items-center'>
                    {/* <span className='flex justify-center items-center'><IoDocumentText/></span> */}
                    <h1 className='text-3xl font-bold'><span className='text-green-400 '> How It Works</span> <br />
                        Generate legal documents in 3 steps</h1>.
                </div>

                <div className='grid items-center gap-8 mt-20 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1'>

                    <div className='border bg-amber-400 py-10 px-5 rounded-2xl'>
                        <div className='flex justify-center items-center mt-5'><FcDocument size={50} />
                        </div>

                        <h1 className='text-center text-xl font-bold'>[ 1 ] Choose Document</h1>
                    </div>

                    <div className='bg-amber-400 border py-10 px-5 rounded-2xl'>
                        <div className='flex justify-center items-center mt-5'><FaFillDrip size={50} /></div>
                        <h1 className='font-bold text-xl text-center'>[ 2 ] Fill Details
                        </h1>
                    </div>

                    <div className='bg-amber-400 border py-10 px-5 rounded-2xl'>
                        <div className=' flex justify-center items-center mt-5'>
                            <AiOutlineFileProtect size={50} /></div>
                             <h1 className='font-bold text-xl text-center'>[ 3 ] Generate & Download
                        </h1>
                        
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className='mx-auto mt-20 mb-16'>
                <div className='text-center mb-12'>
                    <h2 className='text-3xl font-bold text-gray-800 mb-4'>Why Choose Us</h2>
                    <p className='text-xl text-blue-600 font-semibold'>Trusted legal documents made simple</p>
                </div>

                <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8'>
                    {/* Fast Generation Card */}
                    <div className='bg-gray-900 border-2 border-gray-600 rounded-lg p-6 text-white'>
                        <div className='flex items-center mb-4'>
                            <FaBolt className='text-orange-500 mr-2' size={20} />
                            <h3 className='text-lg font-bold'>Fast Generation</h3>
                        </div>
                        <div className='space-y-2'>
                            <p><span className='text-blue-400'>Create</span> docs</p>
                            <p><span className='text-blue-400'>in</span> seconds</p>
                        </div>
                    </div>

                    {/* Secure & Private Card */}
                    <div className='bg-gray-900 border-2 border-gray-600 rounded-lg p-6 text-white'>
                        <div className='flex items-center mb-4'>
                            <FaLock className='text-green-500 mr-2' size={20} />
                            <h3 className='text-lg font-bold'>Secure & Private</h3>
                        </div>
                        <div className='space-y-2'>
                            <p>Your data <span className='text-blue-400'>is</span></p>
                            <p>safe &</p>
                            <p>protected</p>
                        </div>
                    </div>

                    {/* Global Compliance Card */}
                    <div className='bg-gray-900 border-2 border-gray-600 rounded-lg p-6 text-white'>
                        <div className='flex items-center mb-4'>
                            <FaGlobe className='text-blue-500 mr-2' size={20} />
                            <h3 className='text-lg font-bold'>Global Compliance</h3>
                        </div>
                        <div className='space-y-2'>
                            <p>Policies</p>
                            <p>follow</p>
                            <p>standards</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default page
