import './WordDisplay.css';

export default function WordDisplay({ currentWord, correctLetters }) {
    const displayCurrentWord = currentWord.split('').map((letter, index) => {
        return (
            <span className="letter-tile" key={index}>
                {correctLetters.includes(letter) && letter.toUpperCase()}
            </span>
        );
    });

    return (
        <section className="current-word-container">
            {displayCurrentWord}
        </section>
    );
}
