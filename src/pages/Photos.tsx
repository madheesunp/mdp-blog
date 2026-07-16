import { useState } from 'react';
import PhotoStack from '../components/PhotoStack';
import styles from './photos.module.css';

const albumDescription = `i turned 23 in 2026. alot of growth and love over the past year. nearly everyone in these photos are people i have met within the last year. im so thankful and honestly feel so lucky to have stumbled on maybe the most social little corporate corner of silicon valley. the same anxieties about friendships and authenticity have never fully subsided, but this lap around, i need to focus on building trust internally. 

micheal handcrafted a peaches and cream cake! katie helped deliver the chocalate raspberry one

pictured here: katie, katelynn, arushi, qi, michael, akshar, arun, gloria, liz, will, zain, ananya, mary, jess, bishal, parsa, patricio, hailey, tarini, chaidika, yamillah, jason, jia`;
export function Photos() {
  // Tracks whether the stack is open, so the blurb can fade in with it.
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <div>
      <div style={{ textAlign: 'center' }}>
        <h1>pics</h1>
      </div>
      <div
        style={{
          position: 'relative',
          minHeight: '80vh',
          overflow: 'visible',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p
          className={`${styles.description} ${
            galleryOpen ? styles.descriptionVisible : ''
          }`}
        >
          {albumDescription}
        </p>

        <PhotoStack name="23" onExpandedChange={setGalleryOpen} />
      </div>
    </div>
  );
}
