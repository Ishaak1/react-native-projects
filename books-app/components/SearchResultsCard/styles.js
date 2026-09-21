import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({

    bookmark: {

        height: 28,
        width: 28,
    
    },
    
    searchResultCard: {

        width: "95%",
        height: 180,
        backgroundColor: "#fff",
        borderRadius: 20,
        paddingLeft: 4,
        paddingTop: 4,
        paddingBottom: 4,
        alignItems: "center",
        flexDirection: "row",
        marginTop: 12,

    },

    searchResultsImage: {

        height: "99%",
        width: 180,
        backgroundColor: "#eee",
        borderRadius: 16,
        marginRight: 12,

    },

    searchResultsTextSection: {

        height: "100%",
        width: "40%",
        justifyContent: "space-between",

    },

    searchResultsName: {

        fontSize: 16,
        marginBottom: 2,

    },
    
    searchResultsAuthor: {

        fontSize: 14,
        marginBottom: 12,
        color: "#777",

    },

    bookmarkContainer: {

        height: 40,

    },

    bookmarkSize: {

        height: 28,
        width: 28,

    },


})