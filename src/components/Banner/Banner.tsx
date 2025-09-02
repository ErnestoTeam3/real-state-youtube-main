import { FloatedSearch } from "../FloatedSearch";

export function Banner() {
    return (
        <div className ="container relative mx-auto">

            <div className="pt-20 md:pt-0' min-h[80vh] bg-banner bg-no-repet bg-cover bg-center rounded-3xl realtive flex flex-col items-center ms:justify-center" >

                <div className="max-w3xl text-center text-white">
              
                    <h2 className="text-5xl font-semibold">descubre la vivienda ideal para tu familia en toda españa</h2>
                        
                    <p className="mt-2 text-xl md:mt-8">con mas de 30 años de experiencia</p>

                    </div> 
                  </div> 
                    <FloatedSearch />
        </div>
    )
}
