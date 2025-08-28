'use client'

import React from 'react'
import { categoryFilterStyles } from '@/app/styles'

type CategoryFilterProps = {
    selectedCategory: string
    onCategoryChange: (category: string) => void
}

export const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
    return (
        <div style={categoryFilterStyles.container}>
            <label style={categoryFilterStyles.label}>Categoria:</label>
            <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                style={categoryFilterStyles.select}
            >
                <option value="all">Todas</option>
                <option value="docs">Documentação</option>
                <option value="wiki">Wiki</option>
                <option value="api">API</option>
            </select>
        </div>
    )
}

export default CategoryFilter
