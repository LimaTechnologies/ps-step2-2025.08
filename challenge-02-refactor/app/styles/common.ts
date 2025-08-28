// Common styles that can be shared across components

export const containerStyles = {
  base: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  centered: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
  },
  flexRow: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
}

export const textStyles = {
  heading: {
    margin: '0',
    color: '#333',
  },
  subheading: {
    marginBottom: '30px', 
    color: '#333',
  },
  paragraph: {
    color: '#666',
    marginBottom: '15px',
  },
  label: {
    marginRight: '10px',
    fontWeight: 'bold',
  },
  smallText: {
    fontSize: '12px',
    color: '#888',
  },
  noResults: {
    textAlign: 'center' as const,
    padding: '40px',
    color: '#666',
  },
}

export const inputStyles = {
  base: {
    padding: '8px 12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  searchInput: {
    padding: '8px 12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    width: '250px',
  },
}

export const cardStyles = {
  container: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: '#fafafa',
    transition: 'transform 0.2s',
    cursor: 'pointer',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#888',
  },
}

export const tagStyles = {
  container: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap' as const,
  },
  tag: {
    display: 'inline-block',
    padding: '2px 6px',
    margin: '2px',
    backgroundColor: '#e0e0e0',
    borderRadius: '12px',
    fontSize: '11px',
    color: '#555',
  },
  tagButton: (isSelected: boolean) => ({
    padding: '4px 8px',
    border: isSelected ? '2px solid #007bff' : '1px solid #ddd',
    borderRadius: '20px',
    background: isSelected ? '#e7f3ff' : 'white',
    cursor: 'pointer',
    fontSize: '12px',
  }),
}

export const categoryBadgeStyle = (color: string) => ({
  padding: '4px 8px',
  borderRadius: '4px',
  backgroundColor: color,
  color: 'white',
  fontSize: '12px',
  fontWeight: 'bold',
})
