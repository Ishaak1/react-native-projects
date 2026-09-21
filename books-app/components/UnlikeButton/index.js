import { styles } from "./styles"
import { Image, TouchableOpacity } from "react-native"

export default function UnlikeButton({ unlikeBook }) {

    return (

        <TouchableOpacity style={styles.unlike} onPress={unlikeBook}>

            <Image source={require("../../assets/x.png")} style={styles.favoriteScreenImage} />

        </TouchableOpacity>

    )

}