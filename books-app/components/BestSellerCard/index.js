import { styles } from "./styles"
import { ImageBackground, Image, Pressable, View } from "react-native"
import { useState } from "react"
import BestSellerDescriptionCard from "../BestSellerDescriptionCard"

export default function BestSellerCard({ book, navigation, setCurrentBook, favoriteBooks, setFavoriteBooks }) {

    const [ratio, setRatio] = useState(2 / 3)
    
    const isFavorited = favoriteBooks.find(favoriteBook => favoriteBook.id === book.id)

    if (book.image) {
        
        if (book.image !== null) {
            
            Image.getSize(book.image, (width, height) => {
            
                setRatio(width / height)

            })
        }

    }

    function addToFavorites() {

        var newFavoriteBooks = structuredClone(favoriteBooks)

        if (isFavorited) {

            newFavoriteBooks = newFavoriteBooks.filter(currentBook => id !== currentBook.id)
            setFavoriteBooks(newFavoriteBooks)

        } else {

            const newBook = book
            newFavoriteBooks.push(newBook)
            setFavoriteBooks(newFavoriteBooks)

        }

    }

    function navigateToDetails() {

        setCurrentBook(book)

        navigation.navigate("Details", {

            image: book.image,
            name: book.name,
            author: book.author,
            isbn: book.isbn,
            pageCount: book.pageCount,
            description: book.description,
            genre: book.genre,
            rating: book.rating

        })

    }

    return (

        <View style={styles.bestSellerCardSection} >

            <Pressable onPress={navigateToDetails}>

                <ImageBackground style={[styles.bestSellerCard, {aspectRatio: ratio}]}
                                 source={{ uri: book.image}}
                                 resizeMode="cover" >

                    <BestSellerDescriptionCard book={book}
                                               addToFavorites={addToFavorites}
                                               isFavorited={isFavorited}  />

                </ImageBackground>

            </Pressable>

        </View>

    )

}