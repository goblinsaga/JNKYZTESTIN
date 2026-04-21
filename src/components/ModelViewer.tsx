// src/components/ModelViewer.tsx
'use client'

import { useEffect, useRef } from 'react'

interface ModelViewerProps {
    src: string
    onError?: () => void
}

export default function ModelViewer({ src, onError }: ModelViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let isMounted = true

        const loadModel = async () => {
            try {
                // Dinamic import de @google/model-viewer solo cuando se necesita
                await import('@google/model-viewer')

                if (!isMounted || !containerRef.current) return

                // Limpiar contenido previo
                containerRef.current.innerHTML = ''

                // Crear el elemento model-viewer
                const modelViewer = document.createElement('model-viewer')
                modelViewer.setAttribute('src', src)
                modelViewer.setAttribute('alt', '3D model')
                modelViewer.setAttribute('camera-controls', '')
                modelViewer.setAttribute('auto-rotate', '')
                modelViewer.setAttribute('ar', '')
                modelViewer.setAttribute('style', 'width: 100%; height: 100%;')

                modelViewer.addEventListener('error', () => {
                    if (onError) onError()
                })

                containerRef.current.appendChild(modelViewer)
            } catch (err) {
                console.error('Error loading model:', err)
                if (onError) onError()
            }
        }

        loadModel()

        return () => {
            isMounted = false
            if (containerRef.current) {
                containerRef.current.innerHTML = ''
            }
        }
    }, [src, onError])

    return (
        <div ref={containerRef} className="w-full h-full" />
    )
}