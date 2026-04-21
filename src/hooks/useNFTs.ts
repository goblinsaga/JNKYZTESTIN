// src/hooks/useNFTs.ts
import { useState, useEffect, useCallback } from 'react'
import { NFT } from '../types/nft'
import { fetchOwnedTokenIds } from '../services/alchemy'
import { getNFTImageUrl, CACHE_TTL } from '../services/constants'

export function useNFTs(address: string | undefined) {
    const [nfts, setNfts] = useState<NFT[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [totalCount, setTotalCount] = useState(0)

    const cacheKey = `jnkyz_nfts_${address}`

    const loadNFTs = useCallback(async (force = false) => {
        if (!address) return

        setLoading(true)
        setError("")

        try {
            // Verificar caché
            const cached = localStorage.getItem(cacheKey)
            if (cached && !force) {
                const { timestamp, nfts: cachedNfts, totalCount: cachedTotal } = JSON.parse(cached)
                if (Date.now() - timestamp < CACHE_TTL && cachedNfts?.length) {
                    setNfts(cachedNfts)
                    setTotalCount(cachedTotal)
                    setLoading(false)
                    return
                }
            }

            // Obtener IDs
            const tokenIds = await fetchOwnedTokenIds(address)

            if (tokenIds.length === 0) {
                setNfts([])
                setTotalCount(0)
                return
            }

            // Construir NFTs sin metadata
            const freshNFTs = tokenIds.map(tokenId => ({
                tokenId,
                name: `JNKYZ #${tokenId}`,
                image: getNFTImageUrl(tokenId),
            }))

            setNfts(freshNFTs)
            setTotalCount(tokenIds.length)

            // Guardar en caché
            localStorage.setItem(cacheKey, JSON.stringify({
                timestamp: Date.now(),
                nfts: freshNFTs,
                totalCount: tokenIds.length
            }))

        } catch (err) {
            console.error(err)
            setError("Failed to load NFTs")

            // Fallback a caché
            const cached = localStorage.getItem(cacheKey)
            if (cached) {
                const { nfts: cachedNfts, totalCount: cachedTotal } = JSON.parse(cached)
                setNfts(cachedNfts)
                setTotalCount(cachedTotal)
                setError("Using cached data")
            }
        } finally {
            setLoading(false)
        }
    }, [address, cacheKey])

    useEffect(() => {
        if (address) {
            loadNFTs()
        } else {
            setNfts([])
            setTotalCount(0)
        }
    }, [address, loadNFTs])

    return { nfts, loading, error, totalCount, loadNFTs, setNfts }
}