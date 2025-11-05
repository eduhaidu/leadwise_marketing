'use client'

import { useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'


interface ContactUsFormInputs {
  name: string
  email: string
  message: string
  company: string
  privacy: boolean
    phone: string
}

export default function ContactUsForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactUsFormInputs>()
  const [isSubmitted, setIsSubmitted] = useState(false)

  const onSubmit: SubmitHandler<ContactUsFormInputs> = data => {
    console.log(data)
    setIsSubmitted(true)
  }

  return (
    <div className="w-full p-6 bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
      {isSubmitted ? (
        <div className="text-center text-green-400">
          <h2 className="text-2xl font-bold mb-4">Thank you for contacting us!</h2>
          <p>We will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block text-gray-200 mb-2" htmlFor="name">Nume reprezentant</label>
            <input
              id="name"
              className={`w-full p-2 bg-gray-700 text-white border ${errors.name ? 'border-red-500' : 'border-gray-600'} rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent`}
              {...register('name', { required: 'Numele reprezentantului afacerii este necesar' })}
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-200 mb-2" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className={`w-full p-2 bg-gray-700 text-white border ${errors.email ? 'border-red-500' : 'border-gray-600'} rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent`}
              {...register('email', {
                required: 'Email este necesar',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Adresa de email este invalida'
                }
              })}
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-200 mb-2" htmlFor="message">Detalii</label>
            <textarea
              id="message"
              className={`w-full p-2 bg-gray-700 text-white border ${errors.message ? 'border-red-500' : 'border-gray-600'} rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent`}
              rows={4}
              {...register('message', { required: 'Detaliile sunt necesare' })}
            ></textarea>
            {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-200 mb-2" htmlFor="company">Nume companie</label>
            <input
              id="company"
              className={`w-full p-2 bg-gray-700 text-white border ${errors.company ? 'border-red-500' : 'border-gray-600'} rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent`}
              {...register('company', { required: 'Numele companiei este necesar' })}
            />
            {errors.company && <p className="text-red-400 text-sm mt-1">{errors.company.message}</p>}
          </div>

          <div className='mb-4'>
            <label className="block text-gray-200 mb-2" htmlFor="phone">Număr de telefon</label>
            <input
              id="phone"
              type="tel"
              className={`w-full p-2 bg-gray-700 text-white border ${errors.phone ? 'border-red-500' : 'border-gray-600'} rounded focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent`}
              {...register('phone', {
                required: 'Numărul de telefon este necesar',
                pattern: {
                  value: /^\+?[0-9\s\-()]{7,}$/,
                  message: 'Numărul de telefon este invalid'
                }
              })}
            />
            {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}

          </div>

          <div className="mb-4">
            <label className="flex items-center text-gray-200 mb-2" htmlFor="privacy">
              <input
                id="privacy"
                type="checkbox"
                className="mr-2 w-4 h-4 text-lime-600 bg-gray-700 border-gray-600 rounded focus:ring-lime-500"
                {...register('privacy', { required: 'Trebuie să acceptați politica de confidențialitate' })}
              />
              Sunt de acord cu politica de confidențialitate
            </label>
            {errors.privacy && <p className="text-red-400 text-sm mt-1">{errors.privacy.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 border border-lime-500 text-lime-500 p-2 rounded hover:bg-lime-500 hover:text-white transition font-semibold"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  )
}