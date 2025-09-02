import { formatPrice } from "@/utils/formatPrice";
import { PropertyProps } from "./Property.types";
import { LiaStarSolid, LiaBedSolid, LiaBathSolid, LiaRulerCombinedSolid } from "react-icons/lia";
import { TfiLocationPin } from "react-icons/tfi";
import Image from "next/image";
import { Form } from "../Form";


export function Property(props: PropertyProps) {
  const { house } = props;

  return (
    <main className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-[70%,1fr] my-3 py-5">
        <div className="px-6">
          <Image
            src={`/assets/properties/${house.image}`}
            alt={`Casa en ${house.location}`}
            width={1200}
            height={1200}
            className="w-full h-auto rounded-2xl"
            priority
          />
          <h1 className="text-3xl mb-4 text-secondary flex justify-between">
            <span>House {house.id}</span>
            <span className="font-semibold">{formatPrice(house.price)}</span>
          </h1>
          <div className="flex gap-5 my-4">
            <h2 className="flex gap-3 text-xl items-center">
              <TfiLocationPin />
              {house.location}
            </h2>
          </div>
          <div className="flex items-center px-2 py-1 rounded-lg bg-secondary text-white">
            <LiaStarSolid />
            <span className="ml-1 font-semibold">{house.star}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 my-3">
            <div className="flex items-center justify-center px-2 py-1 my-1">
              <LiaBedSolid />
              <span className="ml-2">{house.bedrooms}</span>
            </div>
            <div className="flex items-center justify-center px-2 py-1 my-1">
              <LiaBathSolid />
              <span className="ml-2">{house.bathroom}</span>
            </div>
            <div className="flex items-center justify-center px-2 py-1 my-1">
              <LiaRulerCombinedSolid />
              <span className="ml-2">{house.meters}</span>
            </div>
          </div>
          <div className="my-3">
            {house.description}
          </div>
          <Form/>
        </div>
      </div>
    </main>
  );
}