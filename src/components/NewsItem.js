import React from 'react'

const NewsItem =(props) => {
  

  let { title, description, imageUrl, newsUrl, author, date } = props;
    return (
   
        < div className='my-3'>
      <div className="card" style={{width: "18rem"}}>
  <img 
  src={imageUrl ? imageUrl : "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2185678414.jpg?c=16x9&q=w_800,c_fill"} 
  onError={(e) => { e.target.onerror = null; e.target.src="https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2185678414.jpg?c=16x9&q=w_800,c_fill"}}
  className="card-img-top" 
  alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
     <p className="card-text"><small className="text-body-secondary">By {!author ? "Unknown" : author} on {new Date(date).toGMTString()}</small></p>
    <a rel='noreferrer' href={newsUrl} target="_blank" className="btn btn-sm btn-dark">Read More</a>
  </div>
</div>
      </div>
      
    )

}

export default NewsItem