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
    <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
      {isSubmitted ? (
        <div className="text-center text-green-600">
          <h2 className="text-2xl font-bold mb-4">Thank you for contacting us!</h2>
          <p>We will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="name">Nume reprezentant</label>
            <input
              id="name"
              className={`w-full p-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded`}
              {...register('name', { required: 'Numele reprezentantului afacerii este necesar' })}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className={`w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded`}
              {...register('email', {
                required: 'Email este necesar',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Adresa de email este invalida'
                }
              })}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="message">Detalii</label>
            <textarea
              id="message"
              className={`w-full p-2 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded`}
              rows={4}
              {...register('message', { required: 'Detaliile sunt necesare' })}
            ></textarea>
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="company">Nume companie</label>
            <input
              id="company"
              className={`w-full p-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded`}
              {...register('company', { required: 'Numele companiei este necesar' })}
            />
            {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company.message}</p>}
          </div>

          <div className='mb-4'>
            <label className="block text-gray-700 mb-2" htmlFor="phone">Număr de telefon</label>
            <input
              id="phone"
              type="tel"
              className={`w-full p-2 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded`}
              {...register('phone', {
                required: 'Numărul de telefon este necesar',
                pattern: {
                  value: /^\+?[0-9\s\-()]{7,}$/,
                  message: 'Numărul de telefon este invalid'
                }
              })}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}

          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="privacy">
              <input
                id="privacy"
                type="checkbox"
                className="mr-2"
                {...register('privacy', { required: 'Trebuie să acceptați politica de confidențialitate' })}
              />
              Sunt de acord cu politica de confidențialitate
            </label>
            {errors.privacy && <p className="text-red-500 text-sm mt-1">{errors.privacy.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  )
}