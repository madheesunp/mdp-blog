import styles from './message.module.css';
import { useState, useRef } from "react";

function Message() {

    const [active, setActive] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);


    const handleEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setActive(true);
    };

    const handleLeave = () => {
        timeoutRef.current = setTimeout(() => {
        setActive(false);
        }, 10000);
    };

    return( 
        <div>
            <div className={styles.wrapper}>
            <div className={styles.floating}
                 onMouseEnter={handleEnter}
                 onMouseLeave={handleLeave}
            >
                <div className={styles.myDiv}>
                    <h1>hi, its madison!</h1>
                </div>
            </div>

                <div className={styles.floating2}>
                    <div
                     className={`${styles.slidingElement} ${
                    active ? styles.show : styles.hide
                        }`}
                    >
                        <h2>
                            welcome to my blog ⋅°❀⋆.ೃ࿔*:･ i want to share things that i like and i want people see, i hope u enjoy!
                        </h2>
                    </div>
                </div>

            

            </div>
        </div>
    )
}

export default Message;