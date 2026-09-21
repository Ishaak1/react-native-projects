import { styles } from "./styles"
import { View } from "react-native"
import FavoriteCard from "../FavoriteCard"

export default function FavoritesRow({ row, navigation, setCurrentBook, favoriteBooks, setFavoriteBooks }) {

    return (

        <View style={styles.favoritesRow}>

            {
             
                row.map((book, index) => <FavoriteCard key={index}
                                                       navigation={navigation}
                                                       setCurrentBook={setCurrentBook}
                                                       setFavoriteBooks={setFavoriteBooks}
                                                       favoriteBooks={favoriteBooks}
                                                       book={book} />)
        
            }

        </View>

    )

}