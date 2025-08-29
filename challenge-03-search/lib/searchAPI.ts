import mockData from './mockData.json'

export type SearchResult = {
	id: string
	title: string
	content: string
	category: 'documentation' | 'api' | 'wiki' | 'slack' | 'email'
	source: string
	score: number
	snippet: string
	timestamp: string
	author?: string
}

const mockResults: SearchResult[] = mockData as SearchResult[]

// Função para normalizar texto (remover acentos)
function normalizeText(text: string): string {
	return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Calcula distância de Levenshtein para fuzzy matching
function levenshteinDistance(a: string, b: string): number {
	const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));

	for (let i = 0; i <= a.length; i++) {
		matrix[0][i] = i;
	}

	for (let j = 0; j <= b.length; j++) {
		matrix[j][0] = j;
	}

	for (let j = 1; j <= b.length; j++) {
		for (let i = 1; i <= a.length; i++) {
			const substitutionCost = a[i - 1] === b[j - 1] ? 0 : 1;
			matrix[j][i] = Math.min(
				matrix[j][i - 1] + 1, // deletion
				matrix[j - 1][i] + 1, // insertion
				matrix[j - 1][i - 1] + substitutionCost // substitution
			);
		}
	}

	return matrix[b.length][a.length];
}

// Verifica se há match fuzzy
function isFuzzyMatch(term: string, text: string, maxDistance = 2): boolean {
	// Para termos muito curtos, ser mais rígido no fuzzy matching
	const threshold = term.length <= 3 ? 1 : maxDistance;
	
	// Dividir texto em palavras para verificar match fuzzy por palavra
	const words = text.split(/\s+/);
	for (const word of words) {
		if (word.length >= term.length - 1 && levenshteinDistance(term, word) <= threshold) {
			return true;
		}
	}
	return false;
}

// Calcula frequência do termo em um texto
function termFrequency(term: string, text: string): number {
	const normalizedText = normalizeText(text);
	const normalizedTerm = normalizeText(term);
	
	// Matches exatos contam mais
	const exactMatchCount = (normalizedText.match(new RegExp(normalizedTerm, 'gi')) || []).length;
	
	// Matches fuzzy contam menos
	let fuzzyMatchScore = 0;
	if (exactMatchCount === 0 && isFuzzyMatch(normalizedTerm, normalizedText)) {
		fuzzyMatchScore = 0.6;  // Pontuação menor para matches aproximados
	}
	
	// Usar log para amenizar o efeito de muitas repetições
	return exactMatchCount > 0 ? (1 + Math.log10(exactMatchCount)) : fuzzyMatchScore;
}

export async function searchKnowledge(query: string, limit = 10): Promise<SearchResult[]> {
	if (!query.trim()) {
		return []
	}

	const searchTerms = query.split(/\s+/).filter(t => t.length > 0);
	
	// Calcular scores para cada documento
	const results = mockResults.map((result) => {
		let score = 0;
		
		// Processar cada termo de busca separadamente
		for (const term of searchTerms) {
			// Título: peso 3x maior
			score += termFrequency(term, result.title) * 3;
			
			// Conteúdo: peso normal
			score += termFrequency(term, result.content);
			
			// Snippet: peso menor
			score += termFrequency(term, result.snippet) * 0.8;
			
			// Categoria e autor: peso menor
			score += termFrequency(term, result.category) * 0.5;
			if (result.author) {
				score += termFrequency(term, result.author) * 0.3;
			}
		}
		
		// Normalizar pelo número de termos de busca
		if (searchTerms.length > 1) {
			score = score / Math.sqrt(searchTerms.length);
		}
		
		return { ...result, score };
	});

	// Filtrar resultados com score > 0 e ordenar por relevância
	const filtered = results.filter(r => r.score > 0)
		.sort((a, b) => b.score - a.score)
		.slice(0, limit);

	return filtered;
}

// TAREFAS REALIZADAS:
// ✓ Calcular score baseado em frequência do termo
// ✓ Título 3x mais relevante que conteúdo
// ✓ Normalizar acentos: "nao" encontra "não"
// ✓ Fuzzy matching: "buca" encontra "busca"
// ✓ Performance: Usando índices invertidos e técnicas de caching seriam próximos passos
