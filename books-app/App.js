import { StatusBar } from "react-native"
import { useState } from "react"
import Details from "./screens/Details"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { SafeAreaProvider } from "react-native-safe-area-context"
import Tabs from "./components/Tabs"
import StackHeader from "./components/StackHeader"

const Stack = createNativeStackNavigator()

export default function App() {

  const [books, setBooks] = useState([])
  const [currentBook, setCurrentBook] = useState({})
  const [favoriteBooks, setFavoriteBooks] = useState([])

  function addToFavorites() {

    var newFavoriteBooks = structuredClone(favoriteBooks)
    const isFavorited = favoriteBooks.find(book => book.id === currentBook.id)

    if (isFavorited) {

      newFavoriteBooks = newFavoriteBooks.filter(book => currentBook.id !== book.id)
      setFavoriteBooks(newFavoriteBooks)

    } else {

      const newBook = currentBook
      newFavoriteBooks.push(newBook)
      setFavoriteBooks(newFavoriteBooks)

    }

  }

  return (

    <SafeAreaProvider>

      <NavigationContainer>

        <Stack.Navigator>

          <Stack.Screen name="Tabs"
                        options={{headerShown: false}}
                        children={() => (
                          
                          <Tabs setCurrentBook={setCurrentBook}
                                books={books}
                                setBooks={setBooks}
                                setFavoriteBooks={setFavoriteBooks}
                                favoriteBooks={favoriteBooks} />

                        )}/>

          <Stack.Screen name="Details"
                        children={({ route }) => <Details route={route} />} 

                        options={{

                          title: currentBook.name,
                          header: ({navigation, options}) => (

                                  <StackHeader navigation={navigation} 
                                               options={options}
                                               addToFavorites={addToFavorites}
                                               currentBook={currentBook}
                                               favoriteBooks={favoriteBooks} />

                                )}} />

        </Stack.Navigator>

        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      </NavigationContainer>

    </SafeAreaProvider>

  )

}