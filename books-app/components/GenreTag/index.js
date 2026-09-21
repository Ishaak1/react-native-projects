import { styles } from "./styles"
import { Text, View } from "react-native"

export default function GenreTag({ genre }) {

    return (

        <View style={styles.CategoriesCard}>
            
            <Text style={styles.categoriesText} numberOfLines={1}>
                {genre}
            </Text>
            
        </View>

    )

}