'use client'

import React from 'react'
import { tagSelectorStyles } from '@/app/styles'

type TagSelectorProps = {
    tags: string[]
    selectedTags: string[]
    onTagToggle: (tag: string) => void
}

export const TagSelector = ({ tags, selectedTags, onTagToggle }: TagSelectorProps) => {
    return (
        <div style={tagSelectorStyles.container}>
            <label style={tagSelectorStyles.label}>Tags:</label>
            <div style={tagSelectorStyles.tagsContainer}>
                {tags.map((tag) => (
                    <button
                        key={tag}
                        onClick={() => onTagToggle(tag)}
                        style={tagSelectorStyles.tagButton(selectedTags.includes(tag))}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default TagSelector
