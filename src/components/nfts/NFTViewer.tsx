// src/components/nft/NFTViewer.tsx
'use client'

import { lazy, Suspense, useState } from 'react'
import Image from 'next/image'
import { NFT } from '../../types/nft'
import { getGLBUrl } from '../../services/constants'

const ModelViewer = lazy(() => import('../ModelViewer'))

interface NFTViewerProps {
    nft: NFT
    viewMode: "2d" | "3d"
    onViewModeChange: (mode: "2d" | "3d") => void
}

export function NFTViewer({ nft, viewMode, onViewModeChange }: NFTViewerProps) {
    const [glbError, setGlbError] = useState(false)

    return (
        <div>
            <div className="bg-[#282828] overflow-hidden">
                {viewMode === "2d" ? (
                    <div className="relative aspect-square">
                        <Image
                            src={nft.image}
                            alt={nft.name}
                            fill
                            className="object-contain"
                            onError={(e) => {
                                const img = e.currentTarget;
                                img.src = "https://via.placeholder.com/600?text=No+Image"
                            }}
                        />
                    </div>
                ) : (
                    <div className="aspect-square bg-[#282828] relative">
                        {!glbError ? (
                            <Suspense fallback={
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    Loading...
                                </div>
                            }>
                                <ModelViewer
                                    src={getGLBUrl(nft.tokenId)}
                                    onError={() => setGlbError(true)}
                                />
                            </Suspense>
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                                <p>3D model not available for this token</p>
                                <button
                                    onClick={() => onViewModeChange("2d")}
                                    className="mt-4 px-4 py-2 bg-white text-black rounded-lg"
                                >
                                    Back to 2D
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="flex gap-4 mt-4">
                <button
                    onClick={() => onViewModeChange("2d")}
                    className={`flex-1 py-2 cursor-pointer transition ${viewMode === "2d"
                            ? 'bg-white text-black'
                            : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                        }`}
                >
                    2D View
                </button>
                <button
                    onClick={() => onViewModeChange("3d")}
                    className={`flex-1 py-2 cursor-pointer transition ${viewMode === "3d"
                            ? 'bg-white text-black'
                            : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                        }`}
                >
                    3D View
                </button>
            </div>
        </div>
    )
}