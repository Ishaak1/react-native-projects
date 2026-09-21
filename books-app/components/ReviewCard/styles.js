import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({

    userInfo: {

        flexDirection: "row",
        marginBottom: 8,
        alignItems: "center",
        width: "100%",

    },

    userAvatar: {

        height: 40, 
        width: 40,
        borderRadius: 8,
        marginRight: 4,

    },

    space: {

        width: "100%",
        justifyContent: "space-between",
        alignItems: "flex-end",
        flexDirection: "row",

    },  

    star: {

        height: 20,
        width: 20,
        marginRight: 8,

    },

    heart: {
        
        height: 20,
        width: 20,
        resizeMode: "contain",

    },

    infoSection: {

        justifyContent: "space-between",
        height: 40,

    },

    ratingContainer: {

        alignItems: "center",
        flexDirection: "row",

    },

    likesContainer: {

        flexDirection: "row",

    },

    nameText: {

        fontSize: 16,
        marginTop: 2,

    },

    dateText: {

        fontSize: 16,
        color: "#777",
        marginBottom: 2,

    },

    reviewText: {

        fontSize: 18,
        marginBottom: 4,

    },

    likesText: {

        fontSize: 20,
        marginRight: 8,

    },

    ratingText: {

        fontSize: 20,

    },

})