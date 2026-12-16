import './WordDisplay.css';

export default function WordDisplay({ currentWord }) {
    const displayCurrentWord = currentWord.split('').map((letter, index) => {
        return (
            <span className="letter-tile" key={index}>
                {letter.toUpperCase()}
            </span>
        );
    });

    return (
        <section className="current-word-container">
            {displayCurrentWord}
        </section>
    );
}
