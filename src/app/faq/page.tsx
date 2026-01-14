// src\app\faq\page.tsx
import React from 'react'

function FAQ() {
  return (
    <div className='bg-gray-900 text-white min-h-screen py-16'>
      <div className='max-w-4xl mx-auto px-6'>
        <div className='text-center mb-12'>
          <div className='w-full h-0.5 bg-teal-400 mb-8'></div>
          <h1 className='text-4xl font-bold text-teal-400 mb-4'>FAQ</h1>
          <div className='w-full h-0.5 bg-teal-400'></div>
        </div>

        <div className='space-y-8'>
          <div>
            <p className='text-pink-400 text-lg font-semibold mb-2'>Q: Is this legally valid?</p>
            <p className='text-teal-400 text-lg'>A: Yes, for general use cases.</p>
          </div>

          <div>
            <p className='text-pink-400 text-lg font-semibold mb-2'>Q: Is this free?</p>
            <p className='text-teal-400 text-lg'>A: Yes, basic policies are free.</p>
          </div>

          <div>
            <p className='text-pink-400 text-lg font-semibold mb-2'>Q: Can I edit later?</p>
            <p className='text-teal-400 text-lg'>A: Yes, you can customize anytime.</p>
          </div>

          <div>
            <p className='text-pink-400 text-lg font-semibold mb-2'>Q: How long does it take to generate?</p>
            <p className='text-teal-400 text-lg'>A: Documents are generated instantly.</p>
          </div>

          <div>
            <p className='text-pink-400 text-lg font-semibold mb-2'>Q: Do I need to create an account?</p>
            <p className='text-teal-400 text-lg'>A: No, you can generate policies without registration.</p>
          </div>

          <div>
            <p className='text-pink-400 text-lg font-semibold mb-2'>Q: What formats are available?</p>
            <p className='text-teal-400 text-lg'>A: PDF, HTML, and plain text formats.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ