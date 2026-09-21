import { useState, useEffect } from "react"
import { View, TouchableOpacity, Keyboard } from "react-native"
import { Image } from "expo-image"
import { styles } from "./styles"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Favorites from "../../screens/Favorites"
import Home from "../../screens/Home"
import TabHeader from "../TabHeader"

const Tab = createBottomTabNavigator()

export default function Tabs({ books, setCurrentBook, setFavoriteBooks, favoriteBooks, setBooks }) {
  
  const [bestSellers, setBestSellers] = useState([])
  const [search, setSearch] = useState("")
  const [resultsFound, setResultsFound] = useState(0)
  const [input, setInput] = useState("")
  const [searched, setSearched] = useState(false)
  const [page, setPage] = useState(2)
  const [loading, setLoading] = useState(false)
  const [moreLoading, setMoreLoading] = useState(false)

  useEffect (() => {

    getBestSellers()

  }, [])

  async function getBestSellers() {

    setLoading(true)

    const data = await fetch(`https://api.nytimes.com/svc/books/v3/lists/overview.json?api-key=v2cSoX2YD66Tk59CSwFiSwUhHAAaxHKtOVeBg4KqKi0DdRq5`)
    var books = await data.json()
    
    var topFifteen = []

    for (let i = 0; i < 2; i++) {
      
      for (let j = 0; j < 15; j++) {

        const exists = topFifteen.includes(books.results.lists[i].books[j].isbns[0].isbn13)

        if (!exists) {

          topFifteen.push(books.results.lists[i].books[j].isbns[0].isbn13)

        }

      }

    }

    var newBooks = []

    for (const bestSeller of topFifteen)  {

      const data = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${bestSeller}&key=AIzaSyBZd_O4FPC6ORxTCZaZDcurOHnmFRKaPDs`)
      const book = await data.json()

      if (book.items && book.items.length > 0) {
      
        const volume = book.items[0]
        var rating = 0
        var author = ""
        var genre = ""
        var name = ""
        var description = ""

        if (volume.volumeInfo.averageRating) {
    
          rating = volume.volumeInfo.averageRating

        }

        if (volume.volumeInfo.categories) {

          genre = volume.volumeInfo.categories[0]

        }

        
        if (volume.volumeInfo.authors) {

          author = volume.volumeInfo.authors[0]

        }

        if (volume.volumeInfo.title) {

          name = volume.volumeInfo.title

        }

        if (volume.volumeInfo.description) {

          description = volume.volumeInfo.description

        }
        
        const image = `https://books.google.com/books/publisher/content/images/frontcover/${volume.id}?fife=w800-h1000&source=gbs_api`
        
        const singleBook = {
          
          name: name, 
          author: author, 
          genre: genre, 
          rating: rating, 
          image: image,
          description: description,
          id: volume.id
        
        }

        newBooks.push(singleBook)
        
        if (newBooks.length === 10) {

          break

        }
      
      }                  
    
    }

    setSearched(false)
    setBestSellers(newBooks)
    setBooks(newBooks)
    setLoading(false)

  }

  async function getBooks(query) {

    setLoading(true)

    const data = await fetch(`https://openlibrary.org/search.json?q=${query}&limit=10`)
    const books = await data.json()

    setResultsFound(books.numFound)
    
    if (books.docs.length > 0) {

      var newBooks = []
      
      for (const book of books.docs) {

        var rating = 0
        var author = ""
        var genre = []
        var name = ""
        var description = ""
        var image = null
        var isbn = 0
        var pageCount = 0

        if (book.ia) {

          for (const isbnNum of book.ia) {

            if (isbnNum.includes("isbn")) {
      
              isbn = isbnNum.replace("isbn_", "")
              break

            }

          }

        }

        if (book.isbn) {

          isbn = book.isbn[0]

        }

        if (book.ratings_average) {
      
          rating = book.ratings_average

        }

        if (book.subject_facet) {

          genre = [book.subject_facet[0], book.subject_facet[1]]

        }
          
        if (book.author_name) {

          author = book.author_name[0]

        }

        if (book.title) {

          name = book.title

        }

        if (book.description) {

          description = book.description

        }

        if (book.cover_edition_key) {
            
          image = `https://covers.openlibrary.org/b/olid/${book.cover_edition_key}-L.jpg`
          
        }

        if (book.number_of_pages_median) {

          pageCount = book.number_of_pages_median

        }

        const singleBook = {
          
          name: name, 
          author: author, 
          genre: genre, 
          rating: rating, 
          image: image,
          description: description,
          pageCount: pageCount,
          isbn: isbn,
          id: book.key
        
        }

        newBooks.push(singleBook)

      }

      setBooks(newBooks)
      setSearched(true)
      setPage(2)
      setLoading(false)

    } else {

      setSearched(true)
      setBooks([])
      setLoading(false)

    }

  }

  async function getMoreBooks() {

    setMoreLoading(true)
    var newBooks = structuredClone(books)
    const data = await fetch (`https://openlibrary.org/search.json?q=${search}&limit=10&page=${page}`)
    const newPage = page + 1
    setPage(newPage)
    setResultsFound(resultsFound - 10)

    const results = await data.json()

    for (const book of results.docs) {
      
      var rating = 0
      var author = ""
      var genre = []
      var name = ""
      var description = ""
      var image = null
      var isbn = 0
      var pageCount = 0

      if (book.number_of_pages_median) {

        pageCount = book.number_of_pages_median

      }

      if (book.isbn) {

        isbn = book.isbn[0]

      }

      if (book.ratings_average) {
  
        rating = book.ratings_average

      }

      if (book.subject_facet) {

        genre = [book.subject_facet[0], book.subject_facet[1]] 

      }
      
      if (book.author_name) {

        author = book.author_name[0]

      }

      if (book.title) {

        name = book.title

      }

      if (book.description) {

        description = book.description

      }

      if (book.cover_edition_key) {

        image = `https://covers.openlibrary.org/b/olid/${book.cover_edition_key}-L.jpg`
      
      }

      const singleBook = {
        
        name: name, 
        author: author, 
        genre: genre,
        pageCount: pageCount, 
        rating: rating,
        isbn: isbn, 
        image: image,
        description: description,
        id: book.key
      
      }

      newBooks.push(singleBook)
                        
    }

    setBooks(newBooks)
    setMoreLoading(false)

  }

  function returnToBestSeller() {

    setSearched(false)
    setBooks(bestSellers)

  }

  function submitSearch() {
      
    const newSearch = input 
    setSearch(newSearch)
    getBooks(newSearch)
    setInput("")
    Keyboard.dismiss()

  }

  return (

    <Tab.Navigator screenOptions={{tabBarShowLabel: false}}>

      <Tab.Screen name="Home"
                  children={({ navigation }) => (
          
                    <Home books={books}
                          searched={searched}
                          navigation={navigation}
                          setCurrentBook={setCurrentBook}
                          setFavoriteBooks={setFavoriteBooks}
                          getMoreBooks={getMoreBooks}
                          favoriteBooks={favoriteBooks}
                          resultsFound={resultsFound}
                          moreLoading={moreLoading}
                          getBooks={getBooks}
                          setSearch={setSearch}
                          loading={loading}
                          bestSellers={bestSellers} />

                    )}

                    options={{

                      headerTitle: () => (

                        <TabHeader input={input}
                                   setInput={setInput}
                                   submitSearch={submitSearch} />

                      ),

                    tabBarIcon: ({focused}) => (

                                <Image source={focused ? require("../../assets/home-focused.png") : require("../../assets/home-unfocused.png")}
                                       style={styles.tabIcon} />

                                )

                    }} />

      <Tab.Screen name="Favorites"
                  children={({ navigation }) => (

                        <Favorites favoriteBooks={favoriteBooks}
                                   navigation={navigation}
                                   setFavoriteBooks={setFavoriteBooks}
                                   setCurrentBook={setCurrentBook} />

                  )}

                  options={{

                    headerTitle: () => null,
                    headerTitleAlign: "center",
                    tabBarIcon: ({focused}) => (

                                  <View>

                                      <Image source={focused ? require("../../assets/heart-focused.png") : require("../../assets/heart-unfocused.png")} style={styles.tabIcon} />

                                      {                     

                                        (searched && !loading && !focused) && <TouchableOpacity onPress={returnToBestSeller} style={styles.floatingActionButton}>
                                                                    
                                                                                  <Image source={require("../../assets/reset.svg")} style={styles.floatingActionButtonIcon} />
                                                                
                                                                              </TouchableOpacity>

                                      } 

                                  </View>

                                )

                  }}  />

    </Tab.Navigator>

  )

} 