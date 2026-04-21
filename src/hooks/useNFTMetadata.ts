// src/hooks/useNFTMetadata.ts
import { useState, useEffect } from 'react'
import { NFTMetadata } from '../types/nft'
import { getMetadataUrl } from '../services/constants'

export function useNFTMetadata(tokenId: number | null) {
    const [metadata, setMetadata] = useState<NFTMetadata | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!tokenId) {
            setMetadata(null)
            return
        }

        let mounted = true
        setLoading(true)
        setError(null)

        const fetchMetadata = async () => {
            try {
                const res = await fetch(getMetadataUrl(tokenId))
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                const data = await res.json()
                if (mounted) {
                    setMetadata(data)
                }
            } catch (err) {
                if (mounted) {
                    setError(err instanceof Error ? err.message : 'Failed to load metadata')
                }
            } finally {
                if (mounted) {
                    setLoading(false)
                }
            }
        }

        fetchMetadata()

        return () => {
            mounted = false
        }
    }, [tokenId])

    return { metadata, loading, error }
}