import testPic from "./assets/download.png"

function Card({title,text}){

    return(
        <div className="card">
            <img className="card-image" src={testPic} alt="Picture"></img>
            <h2 className="card-title">{title}</h2>
            <p className="card-text">{text}</p>
        </div>
    );
}

export default Card