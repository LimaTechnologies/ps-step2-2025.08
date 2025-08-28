import { cardStyles, textStyles, tagStyles, categoryBadgeStyle } from './common'

export const documentCardStyles = {
  container: cardStyles.container,
  header: cardStyles.header,
  title: textStyles.heading,
  content: textStyles.paragraph,
  tagsContainer: {
    marginBottom: '10px',
  },
  tag: tagStyles.tag,
  footer: cardStyles.footer,
  categoryBadge: categoryBadgeStyle,
}

export const documentGridStyles = {
  container: {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
  },
  counter: {
    marginBottom: '20px',
  },
  noResults: textStyles.noResults,
}
