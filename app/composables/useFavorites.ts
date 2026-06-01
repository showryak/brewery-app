export const useFavorites = () => {
  const favorites = useState<any[]>('favorites', () => [])

  const isFavorited = (id: string) => {
    return favorites.value.some((b) => b.id === id)
  }

  const toggleFavorite = (brewery: any) => {
    if (isFavorited(brewery.id)) {
      favorites.value = favorites.value.filter((b) => b.id !== brewery.id)
    } else {
      favorites.value = [...favorites.value, brewery]
    }
  }

  return { favorites, isFavorited, toggleFavorite }
}
