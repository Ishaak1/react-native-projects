import { styles } from "./styles"
import { ScrollView, View, Text, ActivityIndicator } from "react-native"
import CategorySection from "../../components/CategorySection"
import BestSellerCard from "../../components/BestSellerCard"
import SearchResultCard from "../../components/SearchResultsCard"
import NoResultsIllustration from "../../components/NoResultsIllustration"
import LoadMoreButton from "../../components/LoadMoreButton"

export default function Home({ books, navigation, setCurrentBook, setFavoriteBooks, favoriteBooks, searched, loading, bestSellers, getMoreBooks, moreLoading, getBooks, resultsFound, setSearch }) {
  
    return (

        <View>

            <ScrollView style={styles.homeScreen}
                        showsVerticalScrollIndicator={false}>

                { 

                    loading ? <ActivityIndicator size="large" style={styles.activityIndicator}/> :
                    
                    (books.length === 0) ? <NoResultsIllustration image={require("../../assets/no-results.png")} 
                                                                  problem="No results found" 
                                                                  solution="Try searching for something else" /> :                
                
                        searched ? <View style={styles.homeScreenCenter}>

                                    {

                                        books?.map((book, index) => <SearchResultCard book={book}
                                                                                      isLastBook={index === books.length - 1}
                                                                                      key={index}
                                                                                      setCurrentBook={setCurrentBook}
                                                                                      navigation={navigation}
                                                                                      setFavoriteBooks={setFavoriteBooks}
                                                                                      favoriteBooks={favoriteBooks} />)

                                    }
                                
                                </View> : 

                                <View style={styles.bestSellerSection} >

                                    <Text style={styles.defaultText}>
                                        Categories
                                    </Text>

                                    <CategorySection setSearch={setSearch} 
                                                     getBooks={getBooks} />
                                    
                                    <Text style={styles.defaultText}>
                                        New York Times Bestsellers
                                    </Text>

                                    {

                                        bestSellers?.map((book, index) => <BestSellerCard key={index}
                                                                                          id={book.id}
                                                                                          book={book}
                                                                                          setCurrentBook={setCurrentBook}
                                                                                          navigation={navigation}
                                                                                          setFavoriteBooks={setFavoriteBooks}
                                                                                          favoriteBooks={favoriteBooks} />)

                                    }

                                </View>

                }

                {

                    moreLoading ? <ActivityIndicator size="large" style={styles.activityIndicator} /> :
                
                    (books.length !== 0 && resultsFound > books.length && searched && !loading && !moreLoading) && 
                    
                        <View style={styles.loadMoreButtonContainer}>
                                    
                            <LoadMoreButton loadMore={getMoreBooks} />  

                        </View>

                }

            </ScrollView>

        </View>

    )

}