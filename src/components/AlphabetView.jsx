import clsx from 'clsx';

import './AlphabetView.css';

export default function AlphabetView({ setGuessedLetters, guesses }) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';
    const { correctLetters, incorrectLetters } = guesses;

    function handleClick(letter) {
        setGuessedLetters((prevGuestLetters) =>
            prevGuestLetters.includes(letter)
                ? prevGuestLetters
                : [...prevGuestLetters, letter]
        );
    }

    const alphabetELements = alphabet.split('').map((letter, index) => (
        <button
            className={clsx(
                'letter-tile',
                correctLetters.includes(letter) && 'correct',
                incorrectLetters.includes(letter) && 'incorrect'
            )}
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
