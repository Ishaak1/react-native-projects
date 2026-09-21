import { styles } from "./styles"
import { TextInput, View, Image } from "react-native"

export default function UserInput({ input, setInput }) {

    return (
        
        <View style={styles.imageContainer} >

            <Image source={require("../../assets/loupe.png")} style={styles.searchIcon} />

            <TextInput style={styles.userInput}
                       placeholder="Enter a book..."
                       placeholderTextColor="grey"
                       value={input}
                       onChangeText={setInput} />
        
        </View>
    
    )

}