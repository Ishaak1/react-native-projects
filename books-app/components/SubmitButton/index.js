import { styles } from "./styles"
import { TouchableOpacity, Image } from "react-native"

export default function SubmitButton({ submitSearch }) {

    return (

        <TouchableOpacity style={styles.submitButton} onPress={submitSearch}>

            <Image source={require("../../assets/right-arrow.png")} style={styles.submitButtonIcon} />
                   
        </TouchableOpacity>

    )

}