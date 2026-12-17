import './AlphabetView.css';

export default function AlphabetView({ setGuessedLetters }) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';

    function handleClick(letter) {
        setGuessedLetters((prevGuestLetters) =>
            prevGuestLetters.includes(letter)
                ? prevGuestLetters
                : [...prevGuestLetters, letter]
        );
    }

    const alphabetELements = alphabet.split('').map((letter, index) => (
        <button
            className="letter-tile"
            key={index}
            onClick={() => handleClick(letter)}
        >
            {letter.toUpperCase()}
        </button>
    ));

    return (
        <section className="alphabet-view-container">
            {alphabetELements}
        </section>
    );
}
