import { styles }  from "./styles"
import { View, Image, Text } from "react-native"

export default function NoResultsIllustration({ image, problem, solution }) {

    return (

        <View style={styles.noResults}>
            
            <Image source={image} style={styles.noResultsImage} />
            
            <Text style={styles.noResultsProblemText}>
                {problem}
            </Text>
            
            <Text style={styles.noResultsSolutionText}>
                {solution}
            </Text>
        
        </View>

    )

}