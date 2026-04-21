// src/types/nft.ts

export type Trait = {
    trait_type: string
    value: string
}

export type NFTMetadata = {
    name: string
    description: string
    image: string
    glb: string
    mml?: string
    fbx?: string
    attributes: Trait[]
}

export type NFT = {
    tokenId: number
    name: string
    image: string
    metadata?: NFTMetadata
}