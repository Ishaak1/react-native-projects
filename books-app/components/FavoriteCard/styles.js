import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({

    favoritesRow: {

        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",

    },

    bookSection: {

        width: "49%",

    },

    favoritesImage: {
        
        width: "100%",
        height: 280,
        borderRadius: 20,
        marginBottom: 8,
        marginTop: 12,
        alignItems: "flex-end",
        overflow: "hidden",

    },

    favoritesName: {

        width: "98%",
        fontSize: 20,
        marginBottom: 4,

    },

    authorContainer: {
        
        flexDirection: "row", 
        width: "100%", 
        justifyContent: "space-between", 
        height: 28,
    
    },

    favoritesAuthor: {

        fontSize: 16,
        color: "#777",

    },

    noImagePlaceholder: {

        width: "100%",
        height: 280,
        borderRadius: 20,
        marginBottom: 8,
        marginTop: 12,
        backgroundColor: "#fff",
        alignItems: "flex-end",
        overflow: "hidden",

    },

})