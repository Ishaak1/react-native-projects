import { StyleSheet } from "react-native"

export const styles= StyleSheet.create({

    stackHeader: {

        width: "100%",
        height: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        height: 120,
        alignItems: "center",
        backgroundColor: "#eee",
        paddingTop: 20,

    },

    backButtonContainer: {

        height: "100%",
        width: 40,
        paddingTop: 40,
        paddingBottom: 32,
        paddingLeft: 12,

    },

    backButton: {

        height: 20,
        width: 20,

    },

    stackTextSection: {
    
        height: "100%",
        width: "70%",
        alignItems: "center",
        paddingTop: 40,

    },

    stackText: {

        fontSize: 16,
        alignItems: "center",
        height: "100%",
        marginRight: 12,
        marginLeft: 12,
        alignSelf: "center",

    },

    bookmarkContainer: {

        height: "100%",
        width: 40,
        paddingTop: 40,
        paddingRight: 12,

    },

    bookmark: {

        height: 28,
        width: 28,
    
    },

    container: {

        width: "100%",
        height: "100%",

    },

})