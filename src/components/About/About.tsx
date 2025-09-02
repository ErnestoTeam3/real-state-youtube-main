import { Transition } from "../Transition";
import Image from "next/image";

export function About() {
  return (
    <Transition className="grid  gap-4px-4 py-8 md:py-44 md:px-36 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center max-w-xl mb-7" id="about">
        <h4 className="text-secondary">Sobre nosotros</h4>
        <h2 className="my-4 text-3xl font-semibold">Más de 1.000 viviendas para vender y comprar en España</h2>
        <p className="mb-10 mt-7">En nuestra plataforma, ofrecemos una amplia variedad de propiedades para satisfacer las necesidades de todos nuestros clientes. Ya sea que esté buscando su primera vivienda, una casa de vacaciones o una inversión, estamos aquí para ayudarle en cada paso del proceso.</p>
        <button className="px-4 py-3 text-white transition-all duration-200 rounded-lg bg-secondary hover:bg-black">Cargar más</button>
      </div>

      <div className="flex items-center justify-center">
        <Image src="/assets/house.jpeg" alt="About" width={350} height={450} className="w-auto h-auto" priority/>
      </div>
    </Transition>
  )
}