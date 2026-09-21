import { styles } from "./styles"
import { Text, View, Image } from "react-native"

export default function RatingChip({ rating }) {

    return (

        <View style={styles.chip}>
            
            <Text style={styles.chipText}>
                {rating.toFixed(1)}
            </Text>
            
            <Image source={require("../../assets/rating-star.png")} style={styles.star} />
        
        </View>

    )

}