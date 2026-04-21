'use client'

import { useEffect, useRef, useState } from 'react'
import {
    ConnectWallet,
    lightTheme,
    useAddress
} from "@thirdweb-dev/react"
import { useRouter, usePathname } from 'next/navigation'

export default function MenuHeader() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    const menuRef = useRef<HTMLDivElement>(null)

    const address = useAddress()
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40)
        }

        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const navigate = (path: string) => {
        router.push(path)
        setMenuOpen(false)
    }

    return (
        <header
            className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled
                ? 'bg-black/60 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)] py-3 border-b border-transparent'
                : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

                {/* LOGO */}
                <div
                    onClick={() => navigate('/')}
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <img src="/jnkyz.png" alt="Logo" className="w-18 h-auto rounded-full" />
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4 relative" ref={menuRef}>

                    {/* WALLET */}
                    <ConnectWallet
                        theme={lightTheme({
                            colors: {
                                modalBg: "#141414",
                                borderColor: "#3f3f46",
                                separatorLine: "#181818",
                                secondaryText: "#c4c4c4",
                                primaryText: "#ffffff",
                                connectedButtonBg: "transparent",
                                primaryButtonBg: "transparent",
                                primaryButtonText: "#ffffff",
                                secondaryButtonHoverBg: "#181818",
                                connectedButtonBgHover: "transparent",
                                walletSelectorButtonHoverBg: "#181818",
                                secondaryButtonText: "#ffffff",
                                secondaryButtonBg: "#181818",
                            },
                        })}
                        hideBuyButton={true}
                        hideSendButton={true}
                        hideReceiveButton={true}
                        modalTitle={"JNKYZ"}
                        switchToActiveChain={true}
                        modalSize={"wide"}
                        showThirdwebBranding={false}
                        modalTitleIconUrl={"/jnkyz.png"}
                        style={{
                            backgroundColor: "transparent",
                            color: "white",
                            border: "1px solid #3f3f46",
                            borderRadius: "0px",
                            height: "50px",
                        }}
                    />

                </div>
            </div>
        </header>
    )
}