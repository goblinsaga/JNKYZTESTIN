/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/nft/NFTModal.tsx
'use client'

import { useState, useEffect, lazy, Suspense } from 'react'
import { NFT } from '../../types/nft'
import { getMetadataUrl, getGLBUrl } from '../../services/constants'
import { NFTViewer } from './NFTViewer'
import { NFTAttributes } from './NFTAttributes'
import { Portal } from '../Portal'

const ModelViewer = lazy(() => import('../ModelViewer'))

interface NFTModalProps {
    nft: NFT
    onClose: () => void
    onMetadataLoad: (metadata: any) => void
}

export function NFTModal({ nft, onClose, onMetadataLoad }: NFTModalProps) {
    const [viewMode, setViewMode] = useState<"2d" | "3d">("2d")
    const [loadingMetadata, setLoadingMetadata] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    // Detectar dispositivo
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768)
        }
        
        checkMobile()
        window.addEventListener('resize', checkMobile)
        
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    useEffect(() => {
        let mounted = true

        const loadMetadata = async () => {
            if (!nft.metadata && mounted) {
                setLoadingMetadata(true)
                try {
                    const res = await fetch(getMetadataUrl(nft.tokenId))
                    const metadata = await res.json()
                    if (mounted) {
                        onMetadataLoad(metadata)
                    }
                } catch (err) {
                    console.error(err)
                } finally {
                    if (mounted) setLoadingMetadata(false)
                }
            }
        }

        loadMetadata()

        return () => {
            mounted = false
        }
    }, [nft.tokenId, nft.metadata, onMetadataLoad])

    // Control de scroll: solo bloquear en desktop
    useEffect(() => {
        if (!isMobile) {
            // Solo bloquear scroll en desktop
            document.body.style.overflow = 'hidden'
        }
        
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isMobile])

    return (
        <Portal>
            <div
                className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
                onClick={onClose}
            >
                <div
                    className={`bg-black border border-zinc-700 w-full max-w-5xl mx-4 overflow-hidden relative
                        ${isMobile ? 'max-h-[90vh]' : 'max-h-none'}`}
                    onClick={e => e.stopPropagation()}
                >
                    {/* Botón de cerrar */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl leading-none z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition"
                    >
                        ×
                    </button>

                    {/* Contenido con scroll condicional */}
                    <div className={`${isMobile ? 'overflow-y-auto' : 'overflow-visible'} max-h-[calc(90vh-2rem)]`}>
                        <div className="p-6 pt-8 lg:pt-6">
                            <div className="flex flex-col lg:flex-row gap-6">
                                {/* Lado izquierdo */}
                                <div className="lg:w-1/2">
                                    <div className="lg:hidden mb-4">
                                        <h2 className="text-xl font-bold pr-8">{nft.name}</h2>
                                    </div>
                                    
                                    <div className="hidden lg:block mb-4">
                                        <h2 className="text-2xl font-bold pr-8">{nft.name}</h2>
                                    </div>
                                    
                                    <NFTViewer
                                        nft={nft}
                                        viewMode={viewMode}
                                        onViewModeChange={setViewMode}
                                    />
                                </div>

                                {/* Lado derecho */}
                                <div className="lg:w-1/2">
                                    <NFTAttributes
                                        metadata={nft.metadata}
                                        loading={loadingMetadata}
                                        tokenId={nft.tokenId}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Portal>
    )
}