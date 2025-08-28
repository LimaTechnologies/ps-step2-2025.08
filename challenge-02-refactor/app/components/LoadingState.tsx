'use client'

import React from 'react'
import { loadingStyles } from '@/app/styles'

export const LoadingState = () => {
    return (
        <div style={loadingStyles.container}>
            <div>Carregando base de conhecimento...</div>
        </div>
    )
}

export default LoadingState
