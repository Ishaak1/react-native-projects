import { styles } from "./styles"
import { View, TouchableOpacity, Text } from "react-native"
import { Image } from "expo-image"

export default function StackHeader({ navigation, options, addToFavorites, favoriteBooks, currentBook }) {
    
    const isFavorited = favoriteBooks.find(favoriteBook => favoriteBook.id === currentBook.id)

    return (

        <View style={styles.stackHeader}>

            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButtonContainer}>

                <Image source={require("../../assets/back-button.png")} style={styles.backButton} />     

            </TouchableOpacity>

            <View style={styles.stackTextSection}>
            
                <Text style={styles.stackText} numberOfLines={2} >
                    {options.title}
                </Text>
            
            </View>
            
            <TouchableOpacity onPress={addToFavorites} style={styles.bookmarkContainer}>

                <Image style={styles.bookmark} source={isFavorited ? require("../../assets/bookmarked.svg") : require("../../assets/bookmark.svg")} />
           
            </TouchableOpacity>
        
        </View>

    )

}