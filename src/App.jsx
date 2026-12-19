import { useState } from 'react';

import './App.css';
import { words } from './data/words';
import { languages } from './data/languages';
import { getFarewellText, getRandomWord } from './data/utils';
import Header from './components/Header';
import GameMessage from './components/GameMessage';
import Languages from './components/Languages';
import WordDisplay from './components/WordDisplay';
import AlphabetView from './components/AlphabetView';

export default function Hangman() {
    const [currentWord, setCurrentWord] = useState(() => getRandomWord(words));
    const [guessedLetters, setGuessedLetters] = useState([]);

    const correctLetters = guessedLetters.filter((letter) =>
        currentWord.includes(letter)
    );

    const incorrectLetters = guessedLetters.filter(
        (letter) => !currentWord.includes(letter)
    );

    const incorrectCount = incorrectLetters.length;

    const guesses = {
        correctLetters,
        incorrectLetters,
        incorrectCount,
    };

    const gameWon = currentWord
        .split('')
        .every((letter) => guessedLetters.includes(letter));
    const gameLost = incorrectCount >= languages.length - 1;
    const isGameOver = gameWon || gameLost;
    const lastGuess = guessedLetters.at(-1);

    const wrongGuess =
        lastGuess !== undefined && !currentWord.includes(lastGuess);

    const farewellText =
        wrongGuess && getFarewellText(languages[incorrectCount - 1]?.name);

    return (
        <main>
            <Header />
            <GameMessage
                message={farewellText}
                status={isGameOver ? (gameWon ? 'won' : 'lost') : null}
            />
            <Languages languages={languages} incorrectCount={incorrectCount} />
            <WordDisplay
                currentWord={currentWord}
                correctLetters={guesses.correctLetters}
            />
            <AlphabetView
                setGuessedLetters={setGuessedLetters}
                guesses={guesses}
                disabled={isGameOver}
            />
            {isGameOver && <button className="new-game">New Game</button>}
        </main>
    );
}
