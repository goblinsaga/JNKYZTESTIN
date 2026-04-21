/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useMemo, useEffect } from 'react'
import { useAddress } from "@thirdweb-dev/react"
import { useNFTs } from '../../hooks/useNFTs'
import { NFTCard } from './NFTCard'
import { NFTModal } from './NFTModal'
import { Pagination } from '../ui/Pagination'
import { ITEMS_PER_PAGE, getMetadataUrl } from '../../services/constants'
import { NFT } from '../../types/nft'

import JSZip from "jszip"
import { saveAs } from "file-saver"

export function NFTGrid() {
    const address = useAddress()
    const { nfts, loading, error, totalCount, loadNFTs, setNfts } = useNFTs(address)

    const [currentPage, setCurrentPage] = useState(1)
    const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null)

    const [selectedIds, setSelectedIds] = useState<number[]>([])
    const [search, setSearch] = useState("")

    const [metadataCache, setMetadataCache] = useState<Record<number, any>>({})

    const toggleSelect = (id: number) => {
        setSelectedIds(prev =>
            prev.includes(id)
                ? prev.filter(i => i !== id)
                : [...prev, id]
        )
    }

    const clearSelection = () => setSelectedIds([])

    const downloadSelected = async () => {
        if (!selectedIds.length) return

        const zip = new JSZip()

        for (const id of selectedIds) {
            try {
                const res = await fetch(getMetadataUrl(id))
                const metadata = await res.json()

                if (metadata.glb) {
                    const glb = await fetch(metadata.glb).then(r => r.blob())
                    zip.file(`${id}.glb`, glb)
                }

                if (metadata.mml) {
                    const mml = await fetch(metadata.mml).then(r => r.text())
                    zip.file(`${id}.mml`, mml)
                }

            } catch (err) {
                console.error("Error downloading NFT", id)
            }
        }

        const content = await zip.generateAsync({ type: "blob" })
        saveAs(content, "jnkyz_nfts.zip")
    }

    // PREFETCH metadata en búsqueda
    useEffect(() => {
        if (!search.trim()) return

        const loadMissingMetadata = async () => {
            const updates: Record<number, any> = {}

            await Promise.all(
                nfts.map(async (nft) => {
                    if (!nft.metadata && !metadataCache[nft.tokenId]) {
                        try {
                            const res = await fetch(getMetadataUrl(nft.tokenId))
                            const data = await res.json()
                            updates[nft.tokenId] = data
                        } catch (err) {
                            console.error("Metadata fetch error", nft.tokenId)
                        }
                    }
                })
            )

            if (Object.keys(updates).length) {
                setMetadataCache(prev => ({ ...prev, ...updates }))

                const updated = nfts.map(nft => ({
                    ...nft,
                    metadata: nft.metadata || updates[nft.tokenId]
                }))

                setNfts(updated)
            }
        }

        loadMissingMetadata()
    }, [search, nfts])

    // FILTRO
    const filteredNFTs = useMemo(() => {
        if (!search.trim()) return nfts

        const q = search.toLowerCase()

        return nfts.filter(nft => {
            if (nft.tokenId.toString().includes(q)) return true

            const metadata = nft.metadata || metadataCache[nft.tokenId]

            if (metadata?.attributes) {
                return metadata.attributes.some((attr: any) =>
                    attr.trait_type?.toLowerCase().includes(q) ||
                    attr.value?.toString().toLowerCase().includes(q)
                )
            }

            return false
        })
    }, [nfts, search, metadataCache])

    const currentNFTs = useMemo(() => {
        return filteredNFTs.slice(
            (currentPage - 1) * ITEMS_PER_PAGE,
            currentPage * ITEMS_PER_PAGE
        )
    }, [filteredNFTs, currentPage])

    const totalPages = useMemo(
        () => Math.ceil(filteredNFTs.length / ITEMS_PER_PAGE),
        [filteredNFTs.length]
    )

    useEffect(() => {
        setCurrentPage(1)
    }, [search])

    const handleNFTClick = (nft: NFT) => setSelectedNFT(nft)

    const handleMetadataLoad = (metadata: any) => {
        if (selectedNFT) {
            const updatedNFT = { ...selectedNFT, metadata }
            setSelectedNFT(updatedNFT)

            const updatedNFTs = nfts.map(nft =>
                nft.tokenId === updatedNFT.tokenId ? updatedNFT : nft
            )
            setNfts(updatedNFTs)
        }
    }

    if (!address) {
        return (
            <div className="text-center text-gray-400 mt-20">
                Connect your wallet to view NFTs
            </div>
        )
    }

    return (
        <section className="max-w-7xl mx-auto px-6 pb-20">

            {/* 🔥 HEADER PRO */}
            <div className="flex flex-col gap-4 mb-8">

                {/* TOP: COUNT */}
                <div className="text-gray-400 text-sm">
                    [{totalCount > 0 && <span>{totalCount} NFTs</span>}]
                </div>

                {/* BOTTOM: SEARCH + ACTIONS */}
                <div className="flex flex-col md:flex-row gap-3 md:items-center">

                    {/* SEARCH */}
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search ID or traits..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-transparent border border-zinc-700 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white"
                        />

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    {/* ACTIONS */}
                    <div className="flex gap-3">

                        <button
                            onClick={downloadSelected}
                            disabled={!selectedIds.length}
                            className="px-6 py-2 border border-zinc-700 disabled:opacity-50 hover:bg-white/10 transition cursor-pointer disabled:cursor-not-allowed"
                        >
                            Download ({selectedIds.length})
                        </button>

                        <button
                            onClick={clearSelection}
                            disabled={!selectedIds.length}
                            className="w-10 h-10 flex items-center justify-center border border-red-400 text-red-400 hover:bg-red-400/10 cursor-pointer disabled:opacity-30 transition"
                        >
                            🗑️
                        </button>

                    </div>
                </div>
            </div>

            {/* STATES */}
            {loading && (
                <div className="text-center text-gray-400 animate-pulse py-20">
                    Loading...
                </div>
            )}

            {!loading && filteredNFTs.length === 0 && (
                <div className="text-center text-gray-400 py-20">
                    No results found
                </div>
            )}

            {/* GRID */}
            {!loading && filteredNFTs.length > 0 && (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {currentNFTs.map((nft) => (
                            <NFTCard
                                key={nft.tokenId}
                                nft={nft}
                                onClick={() => handleNFTClick(nft)}
                                isSelected={selectedIds.includes(nft.tokenId)}
                                onSelect={() => toggleSelect(nft.tokenId)}
                            />
                        ))}
                    </div>

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={(page) => {
                            setCurrentPage(page)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                    />
                </>
            )}

            {/* MODAL */}
            {selectedNFT && (
                <NFTModal
                    nft={selectedNFT}
                    onClose={() => setSelectedNFT(null)}
                    onMetadataLoad={handleMetadataLoad}
                />
            )}
        </section>
    )
}