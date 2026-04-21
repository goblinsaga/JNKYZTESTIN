// src/components/nft/NFTAttributes.tsx
'use client'

import { NFTMetadata } from '../../types/nft'

interface NFTAttributesProps {
    metadata?: NFTMetadata
    loading: boolean
    tokenId: number
}

const IconGLB = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const IconMML = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 9h8M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const IconFBX = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M6 2h9l3 3v17H6z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 2v4h4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 12h8M8 16h6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const IconOpenSea = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        {/* Olas */}
        <path
            d="M3 15c2 2 4-2 6 0s4-2 6 0 4-2 6 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
        />
        {/* Barco base */}
        <path
            d="M7 13h10l-1 3H8l-1-3z"
            fill="currentColor"
        />
        {/* Vela */}
        <path
            d="M12 5l3 6h-6l3-6z"
            fill="currentColor"
        />
    </svg>
)

const getFBXUrl = (tokenId: number) => `https://hvqao2ayj8txzhdp.public.blob.vercel-storage.com/metadata/${tokenId}`
const getOpenSeaUrl = (tokenId: number) => `https://opensea.io/item/ape_chain/0xfdb917b599ba8898325373b34454385489285c10/${tokenId}`

export function NFTAttributes({ metadata, loading, tokenId }: NFTAttributesProps) {
    return (
        <>
            <div>
                <h3 className="text-lg font-semibold mb-3">Attributes</h3>

                {loading ? (
                    <div className="text-gray-400 animate-pulse">Loading...</div>
                ) : metadata?.attributes?.length ? (
                    <div className="grid grid-cols-3 gap-3">
                        {metadata.attributes.map((trait, idx) => (
                            <div key={idx} className="bg-transparent border border-zinc-700 p-3">
                                <div className="text-xs text-center text-gray-400">[{trait.trait_type}]</div>
                                <div className="text-sm text-center font-medium truncate" title={trait.value}>
                                    {trait.value}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-gray-400">No attributes available</div>
                )}

                <div className="mt-4">
                    <a
                        href={getOpenSeaUrl(tokenId)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-[#232323] border border-gray-500 text-white px-4 py-3 transition font-medium"
                    >
                        <IconOpenSea /> View on OpenSea
                    </a>
                </div>
            </div>

            {metadata && (
                <div>
                    <h3 className="text-lg font-semibold mb-3 mt-10">Files</h3>

                    <div className="flex gap-3 flex-wrap">
                        {/* GLB */}
                        <a
                            href={metadata.glb}
                            download
                            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-4 py-3 transition cursor-pointer"
                        >
                            <IconGLB />
                            <span className="text-sm font-medium">GLB</span>
                        </a>

                        {/* MML */}
                        {metadata.mml && (
                            <a
                                href={metadata.mml}
                                download
                                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-4 py-3 transition cursor-pointer"
                            >
                                <IconMML />
                                <span className="text-sm font-medium">MML</span>
                            </a>
                        )}

                        {/* FBX */}
                        <a
                            href={getFBXUrl(tokenId)}
                            target='_blank'
                            download
                            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-4 py-3 transition cursor-pointer"
                        >
                            <IconFBX />
                            <span className="text-sm font-medium">FBX</span>
                        </a>
                    </div>
                </div>
            )}
        </>
    )
}