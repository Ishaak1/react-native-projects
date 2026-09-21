import { ScrollView } from "react-native"
import CategoryCard from "../CategoryCard"

export default function CategorySection({ getBooks, setSearch }) {
    
    const genres = [
        
        "Fiction", 
        "Mystery & Detective", 
        "Thriller", 
        "Horror", 
        "Science Fiction", 
        "Fantasy", 
        "Historical Fiction", 
        "Action & Adventure", 
        "Classics",
        "Literary Fiction", 
        "Young Adult",
        "Romance", 
        "History",
        "Children's Books", 
        "Comics & Graphic Novels"
    
    ]

    return (

        <ScrollView horizontal
                    showsHorizontalScrollIndicator={false} >

            {   

               genres?.map((genre, index) => <CategoryCard key={genre}
                                                           genre={genre}
                                                           getBooks={getBooks}
                                                           setSearch={setSearch}
                                                           index={index} />) 

            }
        
        </ScrollView>

    )

}