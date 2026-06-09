import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
    
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    const updateNews = async () => {
        props.setProgress(10);
        // ✅ CHANGE: page=1 fix karo initially
        const url = `/api/news?country=${props.country}&category=${props.category}&page=1&pageSize=${props.pageSize}`;
        setLoading(true);
        try {
            let data = await fetch(url);
            let parsedData = await data.json();
            
            setArticles(parsedData.articles || []);
            setTotalResults(parsedData.totalResults || 0);
            setPage(1); // ✅ Reset page to 1
        } catch (error) {
            console.error("Error fetching news:", error);
            setArticles([]);
        }
        setLoading(false);
        props.setProgress(100);
    }

    useEffect(() => {
        document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
        updateNews();
        // eslint-disable-next-line
    }, []);

    const fetchMoreData = async () => {
        const nextPage = page + 1;
        const url = `/api/news?country=${props.country}&category=${props.category}&page=${nextPage}&pageSize=${props.pageSize}`;
        
        setPage(nextPage); 
        try {
            let data = await fetch(url);
            let parsedData = await data.json();

            const newArticles = parsedData.articles || [];
            setArticles(articles.concat(newArticles));
            setTotalResults(parsedData.totalResults || 0);
        } catch (error) {
            console.error("Error fetching more news:", error);
        }
    };

    return (
        <>
            <h1 className="text-center" style={{ margin: '35px 0px', marginTop: '90px' }}>
                NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines
            </h1>
            {loading && <Spinner />}
            
            <InfiniteScroll
                dataLength={articles ? articles.length : 0}
                next={fetchMoreData}
                // ✅ CHANGE: Simplified condition
                hasMore={articles && articles.length !== totalResults}
                loader={<Spinner />}
            >
                <div className="container">
                    <div className="row">
                        {articles && articles.map((element, index) => {
                            return <div className="col-md-4" key={`${element.url}-${index}`}>
                                <NewsItem
                                    title={element.title ? element.title : ""}
                                    description={element.description ? element.description : ""}
                                    imageUrl={element.urlToImage}
                                    newsUrl={element.url}
                                    author={element.author}
                                    date={element.publishedAt}
                                />
                            </div>
                        })}
                    </div>
                </div>
            </InfiniteScroll>
        </>
    );
}

News.defaultProps = {
    country: 'us',
    pageSize: 5,
    category: 'general'
}

News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string
}

export default News;