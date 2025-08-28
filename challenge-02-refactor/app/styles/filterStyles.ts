import { inputStyles, textStyles, containerStyles, tagStyles } from './common'

export const filterBarStyles = {
  container: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
    flexWrap: 'wrap' as const,
    alignItems: 'center',
  }
}

export const searchBarStyles = {
  container: {
    marginBottom: '0',
  },
  label: textStyles.label,
  input: inputStyles.searchInput,
}

export const categoryFilterStyles = {
  container: {},
  label: textStyles.label,
  select: inputStyles.base,
}

export const sortSelectorStyles = {
  container: {},
  label: textStyles.label,
  select: inputStyles.base,
}

export const tagSelectorStyles = {
  container: {
    marginBottom: '20px',
  },
  label: textStyles.label,
  tagsContainer: tagStyles.container,
  tagButton: tagStyles.tagButton,
}
