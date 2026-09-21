import { styles } from "./styles"
import UserInput from "../UserInput"
import SubmitButton from "../SubmitButton"
import { View } from "react-native"

export default function TabHeader({ input, setInput, submitSearch }) {

    return (

        <View style={styles.header}>

            <UserInput input={input}
                       setInput={setInput} />

            <SubmitButton submitSearch={submitSearch} />

        </View>

    )

}