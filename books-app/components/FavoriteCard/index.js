import { styles } from "./styles"
import { ImageBackground, Text, View, Pressable } from "react-native"
import UnlikeButton from "../UnlikeButton"

export default function FavoriteCard({ book, navigation, setCurrentBook, favoriteBooks, setFavoriteBooks }) {

    function removeFromFavorites() {

        var newFavoriteBooks = structuredClone(favoriteBooks)
        newFavoriteBooks = newFavoriteBooks.filter(currentBook => book.id !== currentBook.id)
        setFavoriteBooks(newFavoriteBooks)

    }

    function navigateToDetails() {

        setCurrentBook(book)
        
        navigation.navigate("Details", {

            image: book.image,
            name: book.name,
            author: book.author,
            pageCount: book.pageCount,
            isbn: book.isbn,
            description: book.description,
            genre: book.genre,
            rating: book.rating

        })

    }

    return (
              
        <View style={styles.bookSection} >

            <Pressable onPress={navigateToDetails}>

                { 

                    (book.image) ? 
                    
                        <ImageBackground source={{uri : book.image}} style={styles.favoritesImage} imageStyle={{ borderRadius: 12}}>
                                            
                            <UnlikeButton unlikeBook={removeFromFavorites} />
                    
                        </ImageBackground> : 
                        
                        <View style={styles.noImagePlaceholder}>

                            <UnlikeButton unlikeBook={removeFromFavorites} />

                        </View>

                }
            
            </Pressable>

            <View>

                <Text style={styles.favoritesName}
                      numberOfLines={2}>
                    {book.name}
                </Text>

                <View style={styles.authorContainer}>

                    <Text style={styles.favoritesAuthor}>
                        {book.author}
                    </Text>

                </View>

            </View>

        </View>

    )

}