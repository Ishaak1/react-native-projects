import { styles } from "./styles"
import { Image, Text, TouchableOpacity } from "react-native"

export default function CategoryCard({ genre, index, getBooks, setSearch }) {
  
  function getSpecificGenre() {

    const newGenre = `subject:${genre.toLowerCase()}`
    getBooks(newGenre)
    setSearch(genre)

  }

  const genres = {
    
    "Fiction": require("../../assets/fiction.png"),
    "Romance": require("../../assets/romance.png"),
    "Mystery & Detective": require("../../assets/detective.png"),
    "Thriller": require("../../assets/thriller.png"),
    "Horror": require("../../assets/horror.png"),
    "Science Fiction": require("../../assets/sci-fi.png"),
    "Fantasy": require("../../assets/fantasy.png"),
    "Historical Fiction": require("../../assets/his-fi.png"),
    "Action & Adventure": require("../../assets/adventure.png"),
    "Classics": require("../../assets/classics.png"),
    "Literary Fiction": require("../../assets/lit-fi.png"),
    "History": require("../../assets/history.png"),
    "Young Adult": require("../../assets/young-adult.png"),
    "Children's Books": require("../../assets/child.png"),
    "Comics & Graphic Novels": require("../../assets/comic.png")
    
  }
                 
  return (

        <TouchableOpacity style={[styles.CategoryCard, {marginLeft: (index === 0) ? 12 : 0}]} onPress={getSpecificGenre}>

            <Image source={genres[genre]} style={styles.categoriesImage} />

            <Text style={styles.categoriesText}>
                {genre}
            </Text>

        </TouchableOpacity>

    )

}