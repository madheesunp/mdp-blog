import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './carousel.module.css';
import pizza from './landingAssets/pizza.gif';
import music from './landingAssets/music.gif';
import abtme from './landingAssets/kirbysqueeze.gif';
import camera from './landingAssets/camera.gif';
import thoughts from './landingAssets/thoughts.gif';




function Carousel() {
  const navigate = useNavigate();
  const cellCount = 5;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const angle = -selectedIndex * (360 / cellCount);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const labels = [
    "pics",
    "food",
    "music",
    "thoughts",
    "about me!"
    ];
  
  
  return (
    <div className={styles.wrapper}>
        <div className={styles.scene}>
        <div
            className={styles.carousel}
            style={{
            transform: `translateZ(-275px) rotateX(${angle}deg)`
            }}
        >
            

            <div className={styles.carousel__cell1}
                onMouseEnter={() => setHoveredIndex(0)}
                onMouseLeave={() => setHoveredIndex(null)}
            >
                <div className={styles.floating} style={{ animationDelay: '0s' }}>
                    <img
                        src={camera}
                        className={styles.image}
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate('/Photos')}
                    />
                </div>
            </div>
            <div className={styles.carousel__cell}
                onMouseEnter={() => setHoveredIndex(1)}
                onMouseLeave={() => setHoveredIndex(null)}   
            >
                <div className={styles.floating} style={{ animationDelay: '1s' }}>
                    <img src={pizza} className={styles.image} />
                </div>
            </div>
            <div className={styles.carousel__cell} 
                onMouseEnter={() => setHoveredIndex(2)}
                onMouseLeave={() => setHoveredIndex(null)}
            >
                <div className={styles.floating} style={{ animationDelay: '2s' }}>
                    <img src={music} className={styles.image} />
                </div>
            </div>
            <div className={styles.carousel__cell}
                onMouseEnter={() => setHoveredIndex(3)}
                onMouseLeave={() => setHoveredIndex(null)}
            >
                <div className={styles.floating} style={{ animationDelay: '2s' }}>
                    <img src={thoughts} className={styles.image} />
                </div>
            </div>
            <div className={styles.carousel__cell}
                onMouseEnter={() => setHoveredIndex(4)}
                onMouseLeave={() => setHoveredIndex(null)}          
            >
                <div className={styles.floating} style={{ animationDelay: '2s' }}>
                    <img src={abtme} className={styles.image} />
                </div>
            </div>

        </div>

            <div className={styles.buttons}>
                <p style={{ textAlign: 'center' }}>
                <button onClick={() => setSelectedIndex(prev => prev - 1)}>
                    previous
                </button>
                <button onClick={() => setSelectedIndex(prev => prev + 1)}>
                    next
                </button>
                </p>
            </div>
        </div>

        <div className={styles.floating}>  
            <div className={styles.names}>
                {hoveredIndex !== null && <p>{labels[hoveredIndex]}</p>}
            </div>
        </div>  
    </div>
    
  );
}

export default Carousel;