import { styles } from "./styles"
import { Image, ScrollView, View, Text, ActivityIndicator } from "react-native"
import RatingChip from "../../components/RatingChip"
import { useState, useEffect } from "react"
import GenreChip from "../../components/GenreTag"
import ReviewCard from "../../components/ReviewCard"
import LoadMoreButton from "../../components/LoadMoreButton"
import { loremIpsum } from "lorem-ipsum"

export default function Details({ route }) {

    const { image, name, author, description, rating, genre, isbn, pageCount } = route.params

    const [ratio, setRatio] = useState(2 / 3)
    const [reviews, setReviews] = useState([])
    const [remainingReviewers, setRemainingReviewers] = useState(Math.floor(Math.random() * 340) + 1)
    const [totalReviewers, setTotalReviewers] = useState(0)
    const [loading, setLoading] = useState(false)
    const [page, setPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [details, setDetails] = useState({})
    var [theRating, theDescription, theIsbn, theGenre1, theGenre2, thePageCount] = initVars()

    useEffect(() => {

        if (image !== null) {
        
            Image.getSize(image, (width, height) => {
                
                setRatio(width / height)

            })

        }

        if (description === "") {

            getBookDetails(isbn)
        
        } else {

            getReviews()

        }
        
    }, [])

    function initVars() {

        var theRating  = 0
        var theDescription = ""
        var theIsbn = 0
        var theGenre1 = ""
        var theGenre2 = ""
        var thePageCount = 0

        if (rating) {

            theRating = rating

        } else {

            theRating = details.rating

        }

        if (description?.length > 0) {

            theDescription = description

        } else {

            theDescription = details.description

        }

        if (isbn > 0) {

            theIsbn = isbn 

        } else {

            theIsbn = details.isbn 

        }

        if (genre?.length > 0) {

            theGenre1 = genre

        } else {

            theGenre1 = details?.genre?.[0]
            theGenre2 = details?.genre?.[1]

        }

        if (pageCount) {

            thePageCount = pageCount

        } else {

            thePageCount = details.pageCount

        }
        
        return [theRating, theDescription, theIsbn, theGenre1, theGenre2, thePageCount]

    }

    async function getBookDetails(value) {
        
        setLoading(true)
        const data = await fetch (`https://openlibrary.org/search.json?isbn=${value}&fields=description`)
        const books = await data.json()

        if (books.docs.length > 0) {

            for (const book of books.docs)  {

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
                    rating: rating, 
                    image: image,
                    description: description,
                    pageCount: pageCount,
                    isbn: isbn,
                    id: book.cover_edition_key
                
                }
            
                setDetails(singleBook)

            }

        }

        setTotalReviewers(remainingReviewers)        

        await generateReviews()

        setLoading(false)        

    }

    async function generateReviews() {

        var newReviewers = remainingReviewers
        var newReviews = structuredClone(reviews)
        let data

        if (newReviewers > 10) {

            data = await fetch(`https://randomuser.me/api/?format=json&inc=name,dob,picture&results=10&page=${page}`)
            newReviewers -= 10
        
        } else {

            data = await fetch(`https://randomuser.me/api/?format=json&inc=name,dob,picture&results=${newReviewers}&page=${page}`)
            newReviewers -= newReviewers
            
        }

        setRemainingReviewers(newReviewers)  
    
        const results = await data.json()

        for (const result of results.results) {
    
            const likes = Math.floor(Math.random() * 100)
            const sentences = Math.floor(Math.random() * 10) + 1
            const rating = Math.random() * 5

            const review = loremIpsum({

                count: sentences,
                units: "sentences"

            })
            
            const singleReview = {
                
                name: `${result.name.first} ${result.name.last}`,
                avatar: result.picture.large,
                likes: likes,
                rating: rating,
                review: review,
                date: result.dob.date.slice(0, 10)
            
            }
            
            newReviews.push(singleReview)
            
        }

        setReviews(newReviews)
        const newPage = page + 1
        setPage(newPage)  

    }

    async function getReviews() {

        setLoading(true)

        setTotalReviewers(remainingReviewers)        

        await generateReviews()

        setLoading(false)

    }

    async function getMoreReviews() {
        
        setMoreLoading(true)

        await generateReviews()

        setMoreLoading(false)

    }
    
    return (

        <View style={loading ? {} : {paddingRight: 12, paddingLeft: 12, paddingBottom: 12, backgroundColor: "#fff", marginBottom: 60}}>

            <ScrollView showsVerticalScrollIndicator={false}> 

                {

                    loading ? <ActivityIndicator size="large" style={styles.activityIndicator} /> :

                                <View>

                                    <View>

                                        {

                                            (image !== null) ?

                                                <Image source={{uri: image}}
                                                       style={[styles.detailsImage, {aspectRatio: ratio}]}
                                                       resizeMode="contain" /> : <View style={styles.imagePlaceholder} />
                                            
                                        }

                                    </View>

                                        <View style={((!description && !details?.description && !loading)) ? {borderWidth: 1, padding: 8, borderRadius: 8, marginBottom: 12} : {}}>
                                            
                                            <View style={styles.nameContainer}>

                                                <Text style={styles.detailsScreenHeadingText}>
                                                    {name}
                                                </Text>

                                            </View>

                                            <View style={styles.detailsScreenHeading}>

                                                <Text style={styles.detailsScreenAuthorAndReviewersText}>
                                                    {author}
                                                </Text>

                                                {

                                                    (theRating > 0) && <RatingChip rating={theRating} /> 

                                                }

                                            </View>

                                            { 

                                                (theIsbn > 0) &&

                                                    <Text style={styles.isbnText}>
                                                        {theIsbn}
                                                    </Text> 

                                            }

                                            { 
                                                
                                                (theDescription?.length > 0) &&

                                                    <Text style={styles.descriptionText}>
                                                        {theDescription}
                                                    </Text>
                                            
                                            }

                                            <View style={styles.footer}>

                                                <View>

                                                    <View style={styles.row}>
                                                    
                                                        { 
                                                            
                                                            (theGenre1?.length > 0) && <GenreChip genre={theGenre1} /> 

                                                        }

                                                        {

                                                            (theGenre2?.length > 0) && 

                                                                <View style={styles.marginLeft}>
                                                                        
                                                                    <GenreChip genre={theGenre2} />
                                                                
                                                                </View>
                                                        
                                                        }        
                                                    
                                                    </View> 


                                                </View>

                                                { 

                                                    (thePageCount > 0) && 
                                                    
                                                        <View style={styles.pageCount}>
                                                                                
                                                            <Text>
                                                                {thePageCount}
                                                            </Text>
                                                                            
                                                        </View>

                                                }

                                            </View>

                                        </View>

                                    <View style={styles.reviewsAndReviews}>

                                        <Text style={styles.reviewsText}>
                                            Reviews
                                        </Text>

                                        <Text style={styles.detailsScreenAuthorAndReviewersText}>
                                            {totalReviewers}
                                        </Text>
                                    
                                    </View>
                                    
                                    {

                                        loading ? <ActivityIndicator size="large" style={styles.activityIndicator1} /> :

                                            reviews.map((review, index) => <ReviewCard key={index}
                                                                                       index={index}
                                                                                       lastCard={reviews.length - 1}
                                                                                       review={review} />)
                                    
                                    }

                                    {   

                                        (moreLoading) ? <ActivityIndicator size="large" style={styles.activityIndicator2} /> : 
                                        
                                        (remainingReviewers > 0) && <View style={styles.loadMoreButtonContainer}>
                                        
                                                                        <LoadMoreButton loadMore={getMoreReviews} />
                    
                                                                    </View>

                                    }

                                </View>

                }
                    
            </ScrollView>
        

        </View>

    )

}