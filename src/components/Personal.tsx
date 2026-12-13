import { FaSpotify, FaBookOpen } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { PostCard } from "@/components/PostCard";

export default function Personal() {
  return (
    <section className="">
      <div className="grid md:grid-cols-[125px_1fr] gap-x-10 gap-y-6">
        <p className="text-lg text-white/60 font-medium md:pr-4 md:text-right">
          Personal
        </p>
        <div className="space-y-4.5">
          {/* <PostCard /> */}

          {/* Stacked on mobile & tablet (<1024px), 2 columns on desktop (lg+) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Currently Reading */}
            <Link
              href="https://www.goodreads.com/series/321000-lord-of-the-mysteries"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-dashed border-white/20 rounded-xl p-3 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-3 bg-white/5 p-2 border border-dashed border-white/10 rounded-md">
                <Image
                  src="/lotm.jpg"
                  alt="Lord of Mysteries"
                  height={60}
                  width={60}
                  className="rounded-md object-cover shrink-0"
                />

                {/* Book Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium tracking-tight truncate">
                    Lord of the Mysteries
                  </h3>
                  <p className="text-white/60 text-sm truncate">
                    Cuttlefish That Loves Diving
                  </p>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between mt-2 text-sm">
                <p className="text-white/50">Currently Reading</p>
                <div className="flex items-center gap-1.5 mr-1 text-white/60 group-hover:text-white transition-colors">
                  <span>Goodreads</span>
                  <FaBookOpen />
                </div>
              </div>
            </Link>

            {/* Current Favourite Song */}
            <Link
              href="https://open.spotify.com/track/2A97bms3lEk8DlnGJGs88r?si=550a55a8172d486e"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-dashed border-white/20 rounded-xl p-3 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-3 bg-white/5 p-2 border border-dashed border-white/10 rounded-md">
                <Image
                  src="/anohianotoki.jpg"
                  alt="Anohi Anotoki Cover"
                  height={60}
                  width={60}
                  className="rounded-md object-cover shrink-0"
                />

                {/* Song Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium tracking-tight truncate">
                    ラブ・ストーリーは突然に
                  </h3>
                  <p className="text-white/60 text-sm truncate">Kazumasa Oda</p>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between mt-2 text-sm">
                <p className="text-white/50">Current Favourite Song</p>
                <div className="flex items-center gap-1 mr-1 text-white/60 group-hover:text-white transition-colors">
                  <span>Listen on Spotify</span>
                  <FaSpotify />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}