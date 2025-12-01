import Footer from "./Footer.jsx"
import Card from "./Card.jsx"
import Button from "./Button/Button.jsx"

function App() {

  return(
    <>
      <Card
       title="Banana"
       text="An yellow fruit"/>
      <Card
       title="Apple"
       text="A red fruit"/>
      <Card
       title="Orange"
       text="An orange fruit"/>
      <Footer/>
    </>
  );
}

export default App
