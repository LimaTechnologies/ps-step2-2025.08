'use client'

import { useState, useEffect } from 'react'

export type Document = {
    id: string
    title: string
    content: string
    category: 'docs' | 'wiki' | 'api'
    tags: string[]
    createdAt: string
    author: string
}

export type DocumentsFilter = {
    searchTerm: string
    selectedCategory: string
    selectedTags: string[]
    sortBy: string
}

export const useDocuments = () => {
    const [documents, setDocuments] = useState<Document[]>([])
    const [filteredDocs, setFilteredDocs] = useState<Document[]>([])
    const [filters, setFilters] = useState<DocumentsFilter>({
        searchTerm: '',
        selectedCategory: 'all',
        selectedTags: [],
        sortBy: 'title',
    })
    const [loading, setLoading] = useState(false)

    // Fetch documents on mount
    useEffect(() => {
        fetchDocuments()
    }, [])

    // Apply filters and sorting whenever documents or filters change
    useEffect(() => {
        filterAndSortDocuments()
    }, [filters, documents])

    const fetchDocuments = async () => {
        setLoading(true)
        try {
            // Mock data - in a real application, this would be an API call
            const mockDocs: Document[] = [
                {
                    id: '1',
                    title: 'API Documentation',
                    content: 'Complete API reference for Hakutaku platform',
                    category: 'api',
                    tags: ['api', 'reference', 'backend'],
                    createdAt: '2024-01-15',
                    author: 'João Silva',
                },
                {
                    id: '2',
                    title: 'User Guide',
                    content: 'How to use Hakutaku knowledge management system',
                    category: 'docs',
                    tags: ['guide', 'tutorial', 'frontend'],
                    createdAt: '2024-01-20',
                    author: 'Maria Santos',
                },
                {
                    id: '3',
                    title: 'Architecture Overview',
                    content: 'System architecture and design patterns',
                    category: 'wiki',
                    tags: ['architecture', 'design', 'system'],
                    createdAt: '2024-01-10',
                    author: 'Pedro Costa',
                },
            ]
            setDocuments(mockDocs)
        } catch (error) {
            console.error('Error fetching documents:', error)
        } finally {
            setLoading(false)
        }
    }

    const filterAndSortDocuments = () => {
        const { searchTerm, selectedCategory, selectedTags, sortBy } = filters
        let filtered = documents

        if (searchTerm.trim() !== '') {
            filtered = filtered.filter(
                (doc) =>
                    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    doc.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    doc.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    doc.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
            )
        }

        if (selectedCategory !== 'all') {
            filtered = filtered.filter((doc) => doc.category === selectedCategory)
        }

        if (selectedTags.length > 0) {
            filtered = filtered.filter((doc) => selectedTags.some((tag) => doc.tags.includes(tag)))
        }

        if (sortBy === 'title') {
            filtered.sort((a, b) => a.title.localeCompare(b.title))
        } else if (sortBy === 'date') {
            filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        } else if (sortBy === 'author') {
            filtered.sort((a, b) => a.author.localeCompare(b.author))
        }

        setFilteredDocs(filtered)
    }

    const updateFilters = (newFilters: Partial<DocumentsFilter>) => {
        setFilters((prevFilters) => ({ ...prevFilters, ...newFilters }))
    }

    const setSearchTerm = (value: string) => {
        updateFilters({ searchTerm: value })
    }

    const setSelectedCategory = (category: string) => {
        updateFilters({ selectedCategory: category })
    }

    const toggleTag = (tag: string) => {
        updateFilters({
            selectedTags: filters.selectedTags.includes(tag)
                ? filters.selectedTags.filter((t) => t !== tag)
                : [...filters.selectedTags, tag]
        })
    }

    const setSortBy = (sort: string) => {
        updateFilters({ sortBy: sort })
    }

    const getAllTags = () => {
        const allTags = documents.flatMap((doc) => doc.tags)
        return [...new Set(allTags)]
    }

    return {
        documents,
        filteredDocs,
        loading,
        filters,
        setSearchTerm,
        setSelectedCategory,
        toggleTag,
        setSortBy,
        getAllTags,
        fetchDocuments
    }
}

export default useDocuments
