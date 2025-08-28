'use client'

import { useDocuments } from '@/app/hooks'
import { LoadingState, FilterBar, TagSelector, DocumentGrid } from '@/app/components'
import { pageStyles } from '@/app/styles'

export default function KnowledgeBase() {
	const {
		filteredDocs,
		loading,
		filters: { searchTerm, selectedCategory, selectedTags, sortBy },
		setSearchTerm,
		setSelectedCategory,
		toggleTag,
		setSortBy,
		getAllTags
	} = useDocuments()

	const handleSearch = (value: string) => {
		setSearchTerm(value)
	}

	const handleCategoryChange = (category: string) => {
		setSelectedCategory(category)
	}

	const handleTagToggle = (tag: string) => {
		toggleTag(tag)
	}

	const handleSortChange = (sort: string) => {
		setSortBy(sort)
	}

	if (loading) {
		return <LoadingState />
	}

	return (
		<div style={pageStyles.container}>
			<h1 style={pageStyles.heading}>📚 Base de Conhecimento Hakutaku</h1>

			<FilterBar
				searchTerm={searchTerm}
				selectedCategory={selectedCategory}
				sortBy={sortBy}
				onSearchChange={handleSearch}
				onCategoryChange={handleCategoryChange}
				onSortChange={handleSortChange}
			/>

			<TagSelector
				tags={getAllTags()}
				selectedTags={selectedTags}
				onTagToggle={handleTagToggle}
			/>

			<DocumentGrid documents={filteredDocs} />
		</div>
	)
}
