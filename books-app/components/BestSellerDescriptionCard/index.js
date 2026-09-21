import { styles } from "./styles"
import { View, Text, TouchableOpacity  } from "react-native"
import Chip from "../RatingChip"
import { Image } from "expo-image"

export default function BestSellerBookDescription({ book, addToFavorites, isFavorited }) {

    return (

        <View style={styles.descriptionContainer}>
            
            <View style={styles.descriptionSection}>

                <View>

                    <View style={styles.topRow}>

                        <Text style={styles.nameText} numberOfLines={1} ellipsizeMode="tail">
                            {book.name}
                        </Text>

                        {(book.rating > 0) && <Chip rating={book.rating}/>}
                    
                    </View>

                    <Text style={styles.authorText}>
                        {book.author}
                    </Text>

                </View>

                <View style={styles.bottomRow}>

                    <Text style={styles.genreText}>
                        {book.genre.toUpperCase()}
                    </Text>

                    <TouchableOpacity onPress={addToFavorites}>

                        <Image style={styles.bookmark} source={isFavorited ? require("../../assets/bookmarked.svg") : require("../../assets/bookmark.svg")} />

                    </TouchableOpacity>

                </View>

            </View>

        </View>
    
    )

}