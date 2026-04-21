// src/services/constants.ts
export const ALCHEMY_API_KEY = "1LBbYhQTe0JI9CY6L_zQmmDHv9usXC14"
export const ALCHEMY_NFT_URL = "https://apechain-mainnet.g.alchemy.com/nft/v3"
export const collectionAddress = "0xfdb917b599ba8898325373b34454385489285c10"
export const BASE_URL = "https://hvqao2ayj8txzhdp.public.blob.vercel-storage.com"
export const ITEMS_PER_PAGE = 8
export const CACHE_TTL = 1000 * 60 * 60 * 24 * 3

export const getNFTImageUrl = (tokenId: number) => `${BASE_URL}/nfts/${tokenId}.png`
export const getMetadataUrl = (tokenId: number) => `${BASE_URL}/metadata/${tokenId}`
export const getGLBUrl = (tokenId: number) => `https://storage.googleapis.com/jnkyz-public/glb/${tokenId}.glb`