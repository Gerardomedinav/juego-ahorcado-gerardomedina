import img0 from '../assets/img/0.png';
import img1 from '../assets/img/1.png';
import img2 from '../assets/img/2.png';
import img3 from '../assets/img/3.png';
import img4 from '../assets/img/4.png';
import img5 from '../assets/img/5.png';
import img6 from '../assets/img/6.png';
import img7 from '../assets/img/7.png';
import img8 from '../assets/img/8.png';
import img9 from '../assets/img/9.png';

const images:string[] = [img0, img1, img2, img3, img4, img5, img6, img7, img8, img9];
interface Props {
    imageIndex: number; // Index to select the correct image
    }

export function HangImgen({imageIndex}: Props) {
    if (imageIndex < 0 || imageIndex >= 9) {
        imageIndex = 9; // Default to the last image if out of bounds
    }
  return (
    <img
      src={images[imageIndex]} // Change this to img1, img2, etc. based on the game state
      alt="Hangman image representing the current state of the game"
      style={{ width: '200px', height: '200px' }}
    />
  );    
}  