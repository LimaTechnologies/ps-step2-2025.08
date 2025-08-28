'use client'

import React from 'react'
import SearchBar from './SearchBar'
import { CategoryFilter, SortSelector } from '@/app/components'
import { filterBarStyles } from '@/app/styles'

type FilterBarProps = {
    searchTerm: string
    selectedCategory: string
    sortBy: string
    onSearchChange: (value: string) => void
    onCategoryChange: (category: string) => void
    onSortChange: (sort: string) => void
}

export const FilterBar = ({
    searchTerm,
    selectedCategory,
    sortBy,
    onSearchChange,
    onCategoryChange,
    onSortChange,
}: FilterBarProps) => {
    return (
        <div style={filterBarStyles.container}>
            <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
            <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={onCategoryChange} />
            <SortSelector sortBy={sortBy} onSortChange={onSortChange} />
        </div>
    )
}

export default FilterBar
