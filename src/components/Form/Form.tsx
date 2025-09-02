import Image from "next/image";

export function Form() {
    return (
        <div className="p-3">
            <div className="py-4 px-6 rounded-lg shadow-light">
                <div className="flex gap-4 items-center">
                    <Image
                        src="/assets/comercial.png"
                        alt="Comercial"
                        width={60}
                        height={60}
                        className="border-2 border-full border-secondary rounded-full"
                    />
                    <div>
                        <p className="text-lg">Albert Soler</p>
                        <p className="text-sm text-secondary font-semibold">Comercial</p>
                    </div>
                </div>

                <div className="my-5">
                    <div>
                        <label htmlFor="name" className="text-sm font-medium text-secondary">
                            Nombre
                        </label>
                        <div className="mt-2">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                className="w-full rounded-md border-0 py-2 px-3 text-secondary shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-0 focus:ring-inset text-sm"
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label htmlFor="phone" className="text-sm font-medium text-secondary">
                            Teléfono
                        </label>
                        <div className="mt-2">
                            <input
                                id="phone"
                                name="phone"
                                type="phone"
                                autoComplete="phone"
                                className="w-full rounded-md border-0 py-2 px-3 text-secondary shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-0 focus:ring-inset text-sm"
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label htmlFor="description" className="text-sm font-medium text-secondary">
                            Descripción
                        </label>
                        <div className="mt-2">
                            <textarea
                                id="description"
                                name="description"
                                rows={4}
                                className="w-full rounded-md text-sm border-0 py-2 px-3 text-secondary shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-0 focus:ring-inset"
                                defaultValue={''}
                            />
                        </div>
                    </div>
                    <div className="flex justify-between gap-5 my-4">
                    <button className="bg-secondary px-4 py-2 text-white rounded-lg text-sm">Enviar</button>
                    <button className="border-[1px] border-secondary text-secondary px-2 py-2 rounded-lg text-white">llamar</button>
                    </div>

                </div>
            </div>
        </div>
    );
}