import { TouchableOpacity, Text } from "react-native"
import { styles } from "./styles"

export default function LoadMoreButton({ loadMore }) {

    return (

        <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>

            <Text style={styles.loadMoreText}>
                Load More
            </Text>

        </TouchableOpacity>
 
    )

}