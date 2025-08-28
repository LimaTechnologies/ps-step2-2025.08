'use client'

import React from 'react'
import { searchBarStyles } from '@/app/styles'

type SearchBarProps = {
    searchTerm: string
    onSearchChange: (value: string) => void
}

export const SearchBar = ({ searchTerm, onSearchChange }: SearchBarProps) => {
    return (
        <div style={searchBarStyles.container}>
            <label style={searchBarStyles.label}>Buscar:</label>
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Digite para buscar..."
                style={searchBarStyles.input}
            />
        </div>
    )
}

export default SearchBar
