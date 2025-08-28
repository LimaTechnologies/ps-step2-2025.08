'use client'

import React from 'react'
import { sortSelectorStyles } from '@/app/styles'

type SortSelectorProps = {
    sortBy: string
    onSortChange: (sort: string) => void
}

export const SortSelector = ({ sortBy, onSortChange }: SortSelectorProps) => {
    return (
        <div style={sortSelectorStyles.container}>
            <label style={sortSelectorStyles.label}>Ordenar por:</label>
            <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                style={sortSelectorStyles.select}
            >
                <option value="title">Título</option>
                <option value="date">Data</option>
                <option value="author">Autor</option>
            </select>
        </div>
    )
}

export default SortSelector
