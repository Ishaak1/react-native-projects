import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({

    bookmark: {

        height: 28,
        width: 28,
    
    },

    descriptionContainer: {   
        
        width: "100%", 
        paddingHorizontal: 6, 
        paddingBottom: 6,
    
    },
    
    descriptionSection: {

        height: 160,
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        justifyContent: "space-between",

    },

    topRow: {

        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    
    },

    nameText: {

        marginBottom: 4,
        fontSize: 20,
        fontWeight: 600,
        width: "80%",

    },

    authorText: {

        fontSize: 18,
        color: "#777",

    },

    seperate: {

        justifyContent: "space-between",

    },
    
    bottomRow: {

        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",


    },

    genreText: {

        fontSize: 18,
        color: "#777",

    },

})