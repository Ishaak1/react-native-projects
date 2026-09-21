import { styles } from "./styles"
import { View, Text, Pressable } from "react-native"
import { Image } from "expo-image"

export default function SearchResultCard({ book, navigation, setCurrentBook, setFavoriteBooks, isLastBook, favoriteBooks }) {

    const isFavorited = favoriteBooks.find(favoriteBook => favoriteBook.id === book.id)

    function navigateToDetails() {

        setCurrentBook(book)

        navigation.navigate("Details", {

            image: book.image,
            name: book.name,
            author: book.author,
            description: book.description,
            pageCount: book.pageCount,
            isbn: book.isbn,
            genre: book.genre,
            rating: book.rating

        })

    }

    function addToFavorites() {

        var newFavoriteBooks = structuredClone(favoriteBooks)

        if (isFavorited) {

            newFavoriteBooks = newFavoriteBooks.filter(currentBook => book.id !== currentBook.id)
            setFavoriteBooks(newFavoriteBooks)

        } else {

            const newBook = book
            newFavoriteBooks.push(newBook)
            setFavoriteBooks(newFavoriteBooks)

        }

    }

    return (

        <Pressable style={[styles.searchResultCard, {marginBottom: isLastBook ? 12 : 0}]} onPress={navigateToDetails}>

            <Image source={{uri: book.image}} style={styles.searchResultsImage} contentFit="cover" />

            <View style={styles.searchResultsTextSection}>

                <View>

                    <Text style={styles.searchResultsName} numberOfLines={2} ellipsizeMode="tail">
                        {book.name}
                    </Text>
                
                    <Text style={styles.searchResultsAuthor}>
                        {book.author}
                    </Text>

                </View>
                
                <View style={styles.bookmarkContainer} >
                
                    <Pressable onPress={addToFavorites}>
                        
                        <Image style={styles.bookmark} source={isFavorited ? require("../../assets/bookmarked.svg") : require("../../assets/bookmark.svg")} />

                    </Pressable>
                
                </View>
            
            </View>
        
        </Pressable>

    )

}