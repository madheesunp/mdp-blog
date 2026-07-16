import Carousel from '../components/Carousel';
import Message from '../components/Message';

export function Landing() {
      return (
    <div>
      <div id="landingText">
        <h1><Message/></h1>
      </div>

      <div id='carousel'>
        <Carousel/>
      </div>
    </div>
  )
}