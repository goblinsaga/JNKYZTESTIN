/* eslint-disable @typescript-eslint/no-explicit-any */
// src/services/alchemy.ts
import { ALCHEMY_API_KEY, ALCHEMY_NFT_URL, collectionAddress } from './constants'

export async function fetchOwnedTokenIds(address: string): Promise<number[]> {
    const ids: number[] = []
    let pageKey: string | undefined = undefined

    for (let pageCount = 0; pageCount < 50; pageCount++) {
        try {
            let url = `${ALCHEMY_NFT_URL}/${ALCHEMY_API_KEY}/getNFTsForOwner?` +
                `owner=${address}&` +
                `contractAddresses[]=${collectionAddress}&` +
                `withMetadata=false&` +
                `limit=50`

            if (pageKey) url += `&pageKey=${pageKey}`

            const res = await fetch(url)
            if (!res.ok) throw new Error(`Alchemy error: ${res.status}`)

            const data = await res.json()

            const batchIds = data.ownedNfts
                .map((nft: any) => {
                    const hex = nft.tokenId
                    if (!hex) return null
                    return hex.startsWith('0x') ? parseInt(hex, 16) : parseInt(hex, 10)
                })
                .filter((id: number | null): id is number => id !== null && !isNaN(id))

            ids.push(...batchIds)
            pageKey = data.pageKey

            if (!pageKey || data.ownedNfts?.length === 0) break

            await new Promise(resolve => setTimeout(resolve, 100))
        } catch (err) {
            console.error("Error fetching page:", pageCount, err)
            throw err
        }
    }

    return Array.from(new Set(ids)).slice(0, 500)
}