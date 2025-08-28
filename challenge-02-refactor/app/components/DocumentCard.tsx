'use client'

import React from 'react'
import { Document } from '@/app/hooks'
import { formatDate, getCategoryColor } from '@/app/utils'
import { documentCardStyles, tagStyles } from '@/app/styles'

type DocumentCardProps = {
    document: Document
}

export const DocumentCard = ({ document }: DocumentCardProps) => {
    return (
        <div
            key={document.id}
            style={documentCardStyles.container}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
            }}
        >
            <div style={documentCardStyles.header}>
                <h3 style={documentCardStyles.title}>{document.title}</h3>
                <span
                    style={documentCardStyles.categoryBadge(getCategoryColor(document.category))}
                >
                    {document.category.toUpperCase()}
                </span>
            </div>

            <p style={documentCardStyles.content}>{document.content}</p>

            <div style={documentCardStyles.tagsContainer}>
                {document.tags.map((tag) => (
                    <span
                        key={tag}
                        style={tagStyles.tag}
                    >
                        #{tag}
                    </span>
                ))}
            </div>

            <div style={documentCardStyles.footer}
            >
                <span>
                    Por: <strong>{document.author}</strong>
                </span>
                <span>{formatDate(document.createdAt)}</span>
            </div>
        </div>
    )
}

export default DocumentCard
