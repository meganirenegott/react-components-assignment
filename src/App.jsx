import './components/PersonCard.jsx'
import './App.css'
import redQueenImageLocation from './assets/redqueen.jpeg'
import aliceImageLocation from './assets/alice.png'
import madHatterImageLocation from './assets/madHatter.png'
import whiteRabbitImageLocation from './assets/whiteRabbit.png'
import PersonCard from './components/PersonCard.jsx'
import Button from './components/Button.jsx'
import Image from './components/Image.jsx'

function App() {
  function handleClick() { 
    console.log("Button clicked!"); 
  }

  return (
    <div>
      <PersonCard name="Alice Wonderland" age={25} occupation="Explorer" />
      <PersonCard name="White Rabbit" age={5} occupation="Instigator" />
      <PersonCard name="Mad Hatter" age={28} occupation="Confounder" />
      <Button text="Click Me!" onClick={handleClick} />
      <Button text="Press Me!" onClick={handleClick} />
      <PersonCard name="Red Queen" age="Dont Ask" occupation="Offing your Head" />
      <Image assetPath={redQueenImageLocation}></Image>
      <Image assetPath={whiteRabbitImageLocation}></Image>
      <Image assetPath={madHatterImageLocation}></Image>
      <Image assetPath={aliceImageLocation}></Image>

    </div>
  )
}

export default App
