'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import ServiceCard from './ServiceCard'
import { getServices } from './Services'
import  ContactUsForm  from './ContactUsForm'
import { PricingPlans } from './PricingPlans'
import OfferCard from './OfferCard'
import ScrollFade from './ScrollFade'
import TopBar from './TopBar'

const navigation = [
  { name: 'Despre Noi', href: '#despre' },
  { name: 'Servicii', href: '#servicii' },
  { name: 'Contact', href: '#contact' },
  { name: 'Meet the Team', href: '#team' },
]

const services = getServices();

const pricingPlans = PricingPlans();

export default function Example() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="bg-gray-900 scroll-smooth md:scroll-smooth lg:scroll-smooth">
      <TopBar />
      <header className="absolute inset-x-0 top-0 z-50" >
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

      <div className="relative isolate px-6 pt-14 lg:px-8 animated-gradient-bg">
        {/* Floating particles/orbs */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-40 right-[15%] w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float-delay-1"></div>
          <div className="absolute bottom-20 left-[20%] w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-float-delay-2"></div>
        </div>
        
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#3b82f6] to-[#06b6d4] opacity-5 sm:left-[calc(50%-30rem)] sm:w-288.75"
          />
        </div>
        <div className="mx-auto max-w-7xl py-32 sm:py-48 lg:py-56">
            <div className="lg:pr-8">
          <div className="text-center">
            <ScrollFade direction="up" delay={0}>
              <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
                Transformă-ți Brandul într-un
              </h1>
                <h1 className="text-5xl font-semibold tracking-tight text-balance text-cyan-400 sm:text-7xl drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">Lider de Piață</h1>
            </ScrollFade>
            <ScrollFade direction="up" delay={0.2}>
              <p className="mt-8 text-lg font-medium text-pretty text-gray-300 sm:text-xl/6">
                  Creăm campanii de marketing strategice care captivează audiența, generează conversii și accelerează creșterea afacerii tale!
              </p>
            </ScrollFade>
            <ScrollFade direction="up" delay={0.3}>
              <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:from-blue-600 hover:to-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-500"
              >
                Începe Călătoria!
              </a>
              <a href="#" className="text-sm/6 font-semibold text-gray-400 hover:text-gray-300 hover:underline transition-colors">
                Vezi portofoliul <span aria-hidden="true">→</span>
              </a>
            </div>
            </ScrollFade>
          </div>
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
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#3b82f6] to-[#06b6d4] opacity-5 sm:left-[calc(50%+36rem)] sm:w-288.75"
          />
        </div>
        <section id="despre" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* About section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="lg:pr-8">
                    <ScrollFade direction="left" delay={0}>
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Despre noi</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Suntem o agenție de marketing specializată în TikTok, dedicată să ajute brandurile să își crească vizibilitatea și să ajungă la publicul țintă prin conținut creativ și campanii inovatoare.
                        </p>
                    </div>
                    </ScrollFade>
                </div>
            </div>
        </section>
        <section id="servicii" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* Services section */}
                <div className="lg:pr-8">
                    <ScrollFade direction="up" delay={0}>
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Serviciile Noastre</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Ce oferim:
                        </p>
                        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {services.map((service, index) => (
                                <ServiceCard key={index} title={service.title} description={service.description} icon={service.icon} />
                            ))}
                        </div>
                        <p className="mt-4 text-lg text-gray-300">
                            Fiecare serviciu este personalizat pentru a se potrivi nevoilor specifice ale afacerii tale, asigurându-ne că obții cele mai bune rezultate posibile.
                        </p>
                    </div>
                    </ScrollFade>
                    <ScrollFade direction="up" delay={0.2}>
                    <div>
                    <h2 className="text-3xl font-semibold text-white mt-20">Planuri de Prețuri</h2>
                    <p className="mt-4 text-lg text-gray-300">
                        Alege planul care se potrivește cel mai bine nevoilor tale:
                    </p>
                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
                      {pricingPlans.map((plan, index) => (
                          <OfferCard key={index} title={plan.title} price={plan.price} description={plan.description} />
                      ))}
                    </div>
                    <p className="mt-4 text-lg text-gray-300">
                        Toate planurile noastre sunt concepute pentru a oferi valoare maximă și rezultate tangibile pentru afacerea ta.
                    </p>
                    </div>
                    </ScrollFade>
                </div>
        </section>
        <section id="contact" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* Contact section */}
                <div className="lg:pr-8">
                    <ScrollFade direction="up" delay={0}>
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Contactează-ne</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Ești gata să îți duci brandul la următorul nivel? Contactează-ne astăzi pentru a discuta cum putem colabora pentru a-ți atinge obiectivele de marketing.
                        </p>
                        <div className="mt-10">
                            <ContactUsForm />
                        </div>
                    </div>
                    </ScrollFade>
                </div>   
        </section>
        <section id="team" className='mx-auto max-w-7xl py-32 sm:py-48 lg:py-56'>
            {/* Team section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="lg:pr-8">
                    <ScrollFade direction="left" delay={0}>
                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-white">Meet the Team</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Echipa noastră este formată din profesioniști pasionați de marketing digital, creatori de conținut și dezvoltatori web, toți dedicați să ofere rezultate excepționale clienților noștri.
                        </p>
                    </div>
                    </ScrollFade>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}