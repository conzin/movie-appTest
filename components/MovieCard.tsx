"use cient"

import { Card } from "./ui/card"
import { CardContent } from "./ui/card"
import Image from "next/image"
import { Star } from "lucide-react"
import type { MoviecardProps } from "@/app/page"
import Link from "next/link"

const MovieCard = ({ movie }: { movie: MoviecardProps }) => {
  if (!movie.poster_path) return null
  return (
    <Link href={`/movie/${movie.id}`}>
      <Card className="w-57.5 overflow-hidden">
        <CardContent className="p-0">
          <div className="relative h-85 w-full">
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              fill
              sizes="230px"
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="flex flex-col bg-[#F4F4F5] px-3 py-2">
            <p className="flex h-5.75 items-center gap-1">
              <Star fill="yellow" stroke="yellow" size={16} />
              <span className="flex items-center gap-0.5 text-sm text-black">
                {movie.vote_average}
                <span className="text-xs text-gray-300">/10</span>
              </span>
            </p>

            <span className="flex h-14 w-full items-start text-lg">
              {movie.title}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

export default MovieCard
