import React, { useState } from "react";
import styles from "./card.module.css";

interface CardProps {
    frontText?: string;
    backText?: string;
}

const Card: React.FC<CardProps> = ({
    frontText = "HEHEHHEHHE",
    backText = "HAHHAHHAHHHA",
}) => {
    const [isFlipped, setFlipped] = useState<boolean>(false);

    const handleFlip = (): void => {
        setFlipped(!isFlipped);
    };

    return (
        <div className={styles.Card}>
            <div className={styles.container}>
                <div
                    className={`${styles["flip-card"]} ${isFlipped ? styles.flipped : ""}`}
                >
                    <div className={styles.overlay} onClick={handleFlip} />
                    <div className={styles["flip-card-inner"]}>
                        <div className={styles["flip-card-front"]}>
                            <div className={styles["card-content"]}>{frontText}</div>
                        </div>
                        <div className={styles["flip-card-back"]}>
                            <div className={styles["card-content"]}>{backText}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Card;
