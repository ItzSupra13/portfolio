"use client";

import {
    FaRegComment,
    FaRetweet,
    FaRegHeart,
    FaHeart,
    FaRegBookmark,
    FaBookmark,
    FaRegPaperPlane,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

export const PostCard: React.FC = () => {
    const [liked, setLiked] = useState(false);
    const [reposted, setReposted] = useState(false);
    const [bookmarked, setBookmarked] = useState(false);

    return (
        <article className="group w-full border border-dashed border-white/20 rounded-xl p-3.5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            {/* Twitter-style Header */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                    <img
                        src="/me_draw.jpg"
                        alt="AsterDev"
                        width={36}
                        height={36}
                        className="rounded-full border border-white/15 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="text-white font-medium text-base tracking-tight truncate">
                                AsterDev
                            </h3>
                            {/* Verified Badge */}
                            <svg
                                viewBox="0 0 25 25"
                                aria-label="Verified"
                                className="w-3.5 h-3.5 text-[#1d9bf0] fill-current shrink-0"
                            >
                                <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
                            </svg>
                            <span className="text-white/50 text-sm truncate">
                                @aster_dev_ · 7h
                            </span>
                        </div>
                    </div>
                </div>

                <FaXTwitter className="text-white/40 group-hover:text-white/75 transition-colors shrink-0 mt-0.5 text-sm" />
            </div>

            {/* Tweet Copy */}
            <p className="mt-2.5 text-sm text-white/85 leading-relaxed whitespace-pre-wrap">
                I’m kicking off 200 Days of KPI Challenge.
                {"\n\n"}
                I’ve spent enough time writing high-level Python.
                <br />
                Over the next 200 days, I’m working my way down the stack to break into ML Systems & Kernel Engineering.
                {"\n\n"}
                
                Follow the progress here:{" "}
                <Link
                    href="/200-days-of-kpi"
                    className="text-[#1d9bf0] hover:underline"
                >
                    asterdev.vercel.app/200-days-of-kpi
                </Link>
            </p>

            {/* Inner Media Container matching Personal's nested dashed box */}
            <div className="mt-3 bg-white/5 border border-white/10 rounded-xl">
                <Image
                    src="/kpi.png"
                    alt="Axiom"
                    width={1920}
                    height={1080}
                    className="w-full rounded-xl object-cover"
                />
            </div>

            {/* Twitter Action Bar */}
            <div className="mt-2 pt-1 px-1 border-white/10 flex items-center justify-between text-sm text-white/50">
                <button
                    type="button"
                    aria-label="Reply"
                    className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10 transition-colors"
                >
                    <FaRegComment className="text-sm" size={17} />
                    <span>12</span>
                </button>

                <button
                    type="button"
                    onClick={() => setReposted((prev) => !prev)}
                    aria-label="Repost"
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${reposted
                        ? "text-[#00ba7c]"
                        : "hover:text-[#00ba7c] hover:bg-[#00ba7c]/10"
                        }`}
                >
                    <FaRetweet className="text-sm" size={20} />
                    <span>{reposted ? 25 : 24}</span>
                </button>

                <button
                    type="button"
                    onClick={() => setLiked((prev) => !prev)}
                    aria-label="Like"
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${liked
                        ? "text-[#f91880]"
                        : "hover:text-[#f91880] hover:bg-[#f91880]/10"
                        }`}
                >
                    {liked ? (
                        <FaHeart className="text-sm" size={15} />
                    ) : (
                        <FaRegHeart className="text-sm" size={15} />
                    )}
                    <span>{liked ? 149 : 148}</span>
                </button>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => setBookmarked((prev) => !prev)}
                        aria-label="Bookmark"
                        className={`p-1.5 rounded-lg transition-colors ${bookmarked
                            ? "text-[#1d9bf0]"
                            : "hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10"
                            }`}
                    >
                        {bookmarked ? (
                            <FaBookmark className="text-sm" />
                        ) : (
                            <FaRegBookmark className="text-sm" />
                        )}
                    </button>

                    <button
                        type="button"
                        aria-label="Share"
                        className="p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors"
                    >
                        <FaRegPaperPlane className="text-sm" />
                    </button>
                </div>
            </div>
        </article>
    );
};