'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import ServiceCard from './ServiceCard'
import { getServices } from './Services'
import  ContactUsForm  from './ContactUsForm'

const navigation = [
  { name: 'Despre Noi', href: '#despre' },
  { name: 'Servicii', href: '#servicii' },
  { name: 'Contact', href: '#contact' },
  { name: 'Meet the Team', href: '#team' },
]

const services = getServices();

export default function Example() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="bg-gray-900 scroll-smooth md:scroll-smooth lg:scroll-smooth">
      <header className="absolute inset-x-0 top-0 z-50" >
        <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-2 p-2">
              <span className="sr-only">LeadWise Marketing</span>
              <img
                alt=""
                src="./Leadwise.png"
                className="h-5 w-auto"
              />
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className="text-sm/6 font-bold text-gray-200 hover:text-white hover:underline transition-colors">
                {item.name}
              </a>
            ))}
          </div>
          
        </nav>
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-50" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">LeadWise Marketing</span>
                <img
                  alt=""
                  src="./Leadwise.png"
                  className="h-8 w-auto"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-200"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-white/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      <div className="relative isolate px-6 pt-14 lg:px-8 bg-slate-900">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
          />
        </div>
        <div className="mx-auto max-w-7xl py-32 sm:py-48 lg:py-56">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="lg:pr-8">
          <div className="text-left">
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
              Prima agenție de TikTok Marketing din Maramureș!
            </h1>
            <p className="mt-8 text-lg font-medium text-pretty text-gray-300 sm:text-xl/6">
                Hai să-ți punem brandul în feed-ul tuturor!
            </p>
            <div className="mt-10 flex items-center justify-left gap-x-6">
              <a
                href="#"
                className="rounded-md bg-gray-900 border border-lime-500 px-3.5 py-2.5 text-sm font-semibold text-lime-500 shadow-xs hover:bg-lime-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-500 focus:outline-none focus:ring-0 transition-colors"
              >
                Contactează-ne!
              </a>
              <a href="#" className="text-sm/6 font-semibold text-lime-400 hover:text-lime-300 hover:underline transition-colors">
                Află mai multe <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          </div>
          <aside className='mt-8 lg:mt-0'>
            <div className='rounded-2xl bg-gray-800/50 p-6 sm:p-8 border border-gray-700/50'>
            <div className='mt-15 h-40 rounded-lg flex items-center justify-center'>
                <img src="./cata.png" alt="Poza cu cata xdd" className='w-auto h-[800px] object-contain'  />
            </div>
            </div>
          </aside>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
          />
        </div>
        <section id="despre" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* About section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="lg:pr-8">
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Despre noi</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Suntem o agenție de marketing specializată în TikTok, dedicată să ajute brandurile să își crească vizibilitatea și să ajungă la publicul țintă prin conținut creativ și campanii inovatoare.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        <section id="servicii" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* Services section */}
                <div className="lg:pr-8">
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Serviciile Noastre</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Ce oferim:
                        </p>
                        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {services.map((service, index) => (
                                <ServiceCard key={index} title={service.title} description={service.description} />
                            ))}
                        </div>
                        <p className="mt-4 text-lg text-gray-300">
                            Fiecare serviciu este personalizat pentru a se potrivi nevoilor specifice ale afacerii tale, asigurându-ne că obții cele mai bune rezultate posibile.
                        </p>
                    </div>
                </div>
        </section>
        <section id="contact" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* Contact section */}
                <div className="lg:pr-8">
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Contactează-ne</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Ești gata să îți duci brandul la următorul nivel? Contactează-ne astăzi pentru a discuta cum putem colabora pentru a-ți atinge obiectivele de marketing.
                        </p>
                        <div className="mt-10">
                            <ContactUsForm />
                        </div>
                    </div>
                </div>   
        </section>
        <section id="team" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* Team section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="lg:pr-8">
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Meet the Team</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Echipa noastră este formată din profesioniști pasionați de marketing digital, creatori de conținut și dezvoltatori web, toți dedicați să ofere rezultate excepționale clienților noștri.
                        </p>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}