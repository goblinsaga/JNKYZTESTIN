'use client'

import Image from 'next/image'
import { NFT } from '../../types/nft'

interface NFTCardProps {
    nft: NFT
    onClick: () => void
    isSelected: boolean
    onSelect: () => void
}

export function NFTCard({ nft, onClick, isSelected, onSelect }: NFTCardProps) {
    return (
        <div
            className="relative bg-zinc-900 border border-zinc-700 overflow-hidden hover:scale-[1.03] transition cursor-pointer group"
            onClick={onClick}
        >
            {/* CHECKBOX */}
            <div
                className="absolute top-2 left-2 z-10"
                onClick={(e) => e.stopPropagation()}
            >
                <label className="relative flex items-center justify-center cursor-pointer">

                    {/* input real (hidden) */}
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onSelect()}
                        className="peer sr-only"
                    />

                    <div className="
                        w-6 h-6 
                        rounded-md 
                        border border-white/30 
                        bg-black/40 backdrop-blur-md
                        flex items-center justify-center
                        transition-all duration-200

                        peer-hover:border-white/60
                        peer-checked:bg-[#2081E2]
                        peer-checked:border-[#2081E2]
                        peer-checked:shadow-[0_0_10px_rgba(32,129,226,0.8)]
                    ">

                        {/* check icon */}
                        <svg
                            className="w-3 h-3 text-white opacity-0 scale-75 transition-all duration-200 peer-checked:opacity-100 peer-checked:scale-100"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        >
                            <path d="M5 13l4 4L19 7" />
                        </svg>

                    </div>
                </label>
            </div>

            <div className="relative aspect-square">
                <Image
                    src={nft.image}
                    alt={nft.name}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="p-3">
                <div className="text-sm text-gray-300">JNKYZ</div>
                <div className="text-xs text-gray-500">#{nft.tokenId}</div>
            </div>
        </div>
    )
}