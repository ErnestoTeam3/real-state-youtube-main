"use client"

import { Transition } from "../Transition"
import { Slider } from "./Slider"

export function Services() {
  return (
    <Transition className="grid px-4 py-8 md:py-16 md:px-36 md:grid-cols-2 md:gap-28">
      <div className="max-w-xl py-7">
        <h4 className="text-secondary">Servicios</h4>
        <h2 className="my-4 text-3xl font-semibold">Comprometidos tu visión para alquilarla a vendería al mejor precio</h2>
        <p className="text-gray-600">Ofrecemos una gama completa de servicios inmobiliarios para satisfacer todas tus necesidades. Ya sea que estés buscando comprar, vender o alquilar una propiedad, nuestro equipo de expertos está aquí para ayudarte en cada paso del camino. Nos especializamos en asesoramiento personalizado, marketing efectivo y negociaciones exitosas para garantizar que obtengas el mejor trato posible.</p>
      </div>
      <div className="flex items-center justify-center">
        <Slider/>
      </div>

    </Transition>
  )
}