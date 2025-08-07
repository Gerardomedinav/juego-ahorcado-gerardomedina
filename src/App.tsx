import { letters } from './helpers/letters';
import './App.css'
import { HangImgen } from './components/HangImgen';
import { useEffect, useState } from 'react';
import { getRandomWord } from './helpers/getRadomWord';
import ahorcadoImg from './assets/img/ahorcado.png';

function App() {
  const [word,setWord] = useState(getRandomWord);
  const [wordLetters, setWordLetters] =useState( '_ '.repeat(word.length));
  {/* estado del juego intentos */}
  const [attempts, setAttempts ] = useState(0);
  const [loser, setLoser] = useState(false);
  const [won, setWon] = useState(false);
  //efecto si perdio o no 
  useEffect(() => {
    if (attempts >= 9) {
      setLoser(true);
    }
  }, [attempts]);
  //efecto si gano 
  useEffect(() => {
    const currentWordLetters = wordLetters.split(' ').join(""); // Convert the displayed word to an array 
    if (currentWordLetters === word) {
      setWon(true);
      
    }
  }, [wordLetters]);

  const checkLetter = (letter:string) => {
    if (loser) return; // No hacer nada si ya se perdió
    if (won) return; // No hacer nada si ya se ganó
    if (attempts >= 9) return; // No hacer nada si ya se alcanzó el límite de intentos
    if( !word.includes(letter)){
    
      setAttempts(Math.min(attempts + 1, 9 ) );
      return
    }
    const wordLettersArray = wordLetters.split(' '); // Convert the displayed word to an array
    for (let i = 0; i < word.length; i++) {
      if (word[i] === letter) {
        wordLettersArray[i] = letter; // Update the letter in the displayed word
      }
    }
    setWordLetters(wordLettersArray.join(' ')); // Join the array back into a string
  }
  const newGame = () => {
    const newWord = getRandomWord(); // Get a new random word
    setWord(newWord);
    setAttempts(0);
    setLoser(false);
    setWon(false);
    setWordLetters('_ '.repeat(newWord.length));
  }


  return (
    <>
      <div>
        {/* imagen de ahorcado*/}
        <img
          src={ahorcadoImg}
          alt="Cartoon hangman figure on a wooden gallows, neutral background, no text visible, somber tone"
          style={{ width: '100px', height: '100px'}}
        />
        <h1>Juego del Ahorcado</h1>
        
      </div>
      <div>
        {/* componente de imagen del ahorcado que cambia segun el estado del juego */}
        < HangImgen imageIndex={attempts}/>
        <h2>Palabra</h2>
        <p>{wordLetters} </p>
        <h2>Intentos: {attempts}</h2>
        {
          (loser) ? <h2 style={{ color: 'red' }}>💀 Perdió {word}</h2>: ""
        }
         {
          (won) ? <h2 style={{ color: 'green' }}>😁 !!!Felicidades Usted Gano!!!</h2>: ""
        }
        <h2>Letras</h2>
        {/* Letras botones*/}
        {
          letters.map ((letter)=>(
            <button
              onClick={()=>checkLetter(letter)}
              key={letter} >{letter}
            </button>
          ))
        }
        <br /><br />
        <button onClick={newGame}>Nuevo Juego</button>

      </div>
      
    </>
  );
}

export default App;

