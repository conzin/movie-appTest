import { Star } from "lucide-react"
import { CardContent } from "./ui/card"

import Image from "next/image"

interface ContentImageProps {
  playing: string
  contentname: string
  contentimage: string
  rating: number
  contenttext: string
}

const Contentimage = ({
  playing,
  contentname,
  contentimage,
  rating,
  contenttext,
}: ContentImageProps) => {
  return (
    <CardContent className="relative flex h-150 w-full overflow-hidden p-0">
      <Image
        src={contentimage}
        alt={contentname}
        priority
        fill
        unoptimized
        sizes="100vw"
        className="object-cover"
        style={{ objectFit: "cover" }}
      />
      <div className="absolute bottom-39.5 left-35 flex h-66 w-101 flex-col gap-4">
        <h3 className="text-base font-bold text-white">{playing}</h3>
        <h1 className="text-4xl font-bold text-white">{contentname}</h1>
        <span className="flex items-center gap-2">
          <Star fill="yellow" stroke="yellow" size={30} />
          <span className="text-white">{rating}/10</span>
        </span>
        <p className="w-75.5 text-xs font-normal text-[#FAFAFA]">
          {contenttext}
        </p>
        <button className="flex w-36.25 cursor-pointer items-center gap-2 rounded-md bg-white p-3">
          <div className="relative h-4 w-4">
            <Image src={"/play.png"} alt="trailer" width={16} height={16} />
          </div>
          <p className="text-sm">Watch Trailer</p>
        </button>
      </div>
    </CardContent>
  )
}
export default Contentimage
