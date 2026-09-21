import { styles } from "./styles"
import { View, Text, Image } from "react-native"

export default function ReviewCard({ review, index, lastCard }) {

    return (

        <View style={[{marginBottom: (index !== lastCard) ? 0 : 60}, {marginTop: (index === 0) ? 0: 20}]}>
        
            <View style={styles.userInfo}>
                
                <View style={styles.space}>

                    <View style={{flexDirection: "row"}}>
                    
                        <Image source={{uri: review.avatar}} style={styles.userAvatar} />
                    
                        <View style={styles.infoSection}>

                            <Text style={styles.nameText}>
                                {review.name}
                            </Text>

                            <Text style={styles.dateText}>
                                {review.date}
                            </Text>
                        
                        </View>

                    </View>
                
                    { 
                        (review.rating > 0.1) &&
                    
                        <View style={styles.ratingContainer}>

                            <Image source={require("../../assets/star.png")} style={styles.star} />

                            <Text style={styles.ratingText}>
                                {review.rating.toFixed(1)}
                            </Text>
                        
                        </View>
                    
                    }

                </View>

            </View>

            <Text style={styles.reviewText}>
                {review.review}
            </Text>

            {
                (review.likes > 0) && <View style={styles.likesContainer}>
                                
                                        <Text style={styles.likesText}>
                                            {review.likes}
                                        </Text>
                                        
                                        <Image source={require("../../assets/heart-focused.png")} style={styles.heart} />
                                        
                                      </View> 

            }

        </View>

    )
    
}