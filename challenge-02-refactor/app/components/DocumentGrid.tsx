'use client'

import React from 'react'
import { Document } from "@/app/hooks"
import { DocumentCard } from '@/app/components'
import { documentGridStyles } from '@/app/styles'

type DocumentGridProps = {
    documents: Document[]
}

export const DocumentGrid = ({ documents }: DocumentGridProps) => {
    return (
        <>
            <div style={documentGridStyles.counter}>
                <strong>{documents.length}</strong> documento(s) encontrado(s)
            </div>

            <div style={documentGridStyles.container}>
                {documents.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                ))}
            </div>

            {documents.length === 0 && (
                <div style={documentGridStyles.noResults}
                >
                    <h3>Nenhum documento encontrado</h3>
                    <p>Tente ajustar os filtros de busca</p>
                </div>
            )}
        </>
    )
}

export default DocumentGrid
