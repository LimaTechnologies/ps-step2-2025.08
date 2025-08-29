import { expect } from 'chai'
import { searchKnowledge } from '../lib/searchAPI'

describe('Search Relevance Algorithm', () => {
	it('should return empty array for empty query', async () => {
		const results = await searchKnowledge('')
		expect(results).to.deep.equal([])
	})

	it('should return results for valid query', async () => {
		const results = await searchKnowledge('busca')
		expect(results.length).to.be.greaterThan(0)
		expect(results[0]).to.have.property('id')
		expect(results[0]).to.have.property('title')
		expect(results[0]).to.have.property('score')
	})

	it('should prioritize title matches over content matches', async () => {
		const results = await searchKnowledge('busca')

		const titleMatch = results.find((r) => r.title.toLowerCase().includes('busca'))
		const contentOnlyMatch = results.find((r) => !r.title.toLowerCase().includes('busca') && r.content.toLowerCase().includes('busca'))

		if (titleMatch && contentOnlyMatch) {
			expect(titleMatch.score).to.be.greaterThan(contentOnlyMatch.score)
		}
	})

	it('should calculate non-zero relevance scores', async () => {
		const results = await searchKnowledge('RAG')
		expect(results.length).to.be.greaterThan(0)
		expect(results.every(r => r.score > 0)).to.be.true
	})
	
	it('should handle accents/diacritics normalization', async () => {
		// Buscar termo sem acento deve encontrar resultados com acento
		const results = await searchKnowledge('semantica')
		const foundMatch = results.some(r => 
			r.title.toLowerCase().includes('semântica') || 
			r.content.toLowerCase().includes('semântica')
		)
		expect(foundMatch).to.be.true
	})
	
	it('should handle typos with fuzzy matching', async () => {
		// Buscar termo com erro de digitação deve encontrar resultados corretos
		const results = await searchKnowledge('buca')
		const foundMatch = results.some(r => 
			r.title.toLowerCase().includes('busca') || 
			r.content.toLowerCase().includes('busca')
		)
		expect(foundMatch).to.be.true
	})
	
	it('should consider multi-term queries', async () => {
		// Buscar com múltiplos termos deve encontrar documentos relevantes para todos os termos
		const results = await searchKnowledge('hakutaku busca')
		expect(results.length).to.be.greaterThan(0)
		expect(results[0].score).to.be.greaterThan(0)
	})
	
	it('should rank more specific matches higher', async () => {
		// Documentos com mais ocorrências do termo de busca devem ter score maior
		const results = await searchKnowledge('IA')
		
		if (results.length >= 2) {
			// Verificar se o primeiro resultado é mais relevante (tem mais ocorrências ou no título)
			const firstResult = results[0]
			const secondResult = results[1]
			
			expect(firstResult.score).to.be.greaterThan(secondResult.score)
		}

		// Todos os resultados devem ter score calculado (não 0)
		results.forEach((result) => {
			expect(result.score).to.be.greaterThan(0)
		})

		for (let i = 1; i < results.length; i++) {
			expect(results[i - 1].score).to.be.at.least(results[i].score)
		}
	})

	it('should handle accent normalization', async () => {
		const results = await searchKnowledge('semantica')
		expect(results.some((r) => r.title.includes('semântica') || r.content.includes('semântica'))).to.equal(true)
	})

	it('should respect limit parameter', async () => {
		const results = await searchKnowledge('busca', 3)
		expect(results.length).to.be.at.most(3)
	})

	it('should handle partial word matches', async () => {
		const results = await searchKnowledge('integr')
		expect(results.some((r) => r.title.includes('integração') || r.content.includes('integração'))).to.equal(true)
	})
})

describe('Edge Cases', () => {
	it('should handle single character query', async () => {
		const results = await searchKnowledge('a')
		expect(Array.isArray(results)).to.equal(true)
	})

	it('should handle special characters', async () => {
		const results = await searchKnowledge('GraphQL')
		expect(results.length).to.be.greaterThan(0)
	})

	it('should handle case insensitive search', async () => {
		const lowerResults = await searchKnowledge('graphql')
		const upperResults = await searchKnowledge('GRAPHQL')
		const mixedResults = await searchKnowledge('GraphQL')

		expect(lowerResults.length).to.equal(upperResults.length)
		expect(lowerResults.length).to.equal(mixedResults.length)
	})
})
