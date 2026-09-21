import { styles } from "./styles"
import { ScrollView, View } from "react-native"
import FavoritesRow from "../../components/FavoritesRow"
import NoResultsIllustration from "../../components/NoResultsIllustration"

export default function Favorites({ favoriteBooks, navigation, setCurrentBook, setFavoriteBooks }) {

    var rows = []
    var start = 0
    var end = 2

    for (let i = 0; i < Math.ceil(favoriteBooks.length / 2); i++) {

        if (i === 0) {

            rows.push(favoriteBooks.slice(start, end))
        
        } else {

            start = start + 2
            end = end + 2
            rows.push(favoriteBooks.slice(start, end))

        }   

    }

    return (

        <View style={styles.favoritesScreenBackground}>

            <ScrollView showsVerticalScrollIndicator={false} >

                {  

                    (rows.length === 0) ? <NoResultsIllustration image={require("../../assets/favorites.png")} 
                                                                 problem="No favorites yet" 
                                                                 solution="Start adding books to build your favorites list" /> :

                        rows.map((row, index) => <FavoritesRow row={row}
                                                               navigation={navigation}
                                                               favoriteBooks={favoriteBooks}
                                                               setFavoriteBooks={setFavoriteBooks}
                                                               setCurrentBook={setCurrentBook}
                                                               key={index} />)
                    
                }

            </ScrollView>
        
        </View>

    )

}