import { useState } from 'react';

import './App.css';

import Header from './components/Header';
import GameMessage from './components/GameMessage';
import Languages from './components/Languages';
import WordDisplay from './components/WordDisplay';
import AlphabetView from './components/AlphabetView';

export default function Hangman() {
    const [currentWord, setCurrentWord] = useState('react');
    const [guessedLetters, setGuessedLetters] = useState([]);

    const guesses = {
        correctLetters: guessedLetters.filter((letter) =>
            currentWord.includes(letter)
        ),
        incorrectLetters: guessedLetters.filter(
            (letter) => !currentWord.includes(letter)
        ),
        getIncorrectCount: function () {
            return this.incorrectLetters.length;
        },
    };

    return (
        <main>
            <Header />
            <GameMessage />
            <Languages incorrectCount={guesses.getIncorrectCount()} />
            <WordDisplay
                currentWord={currentWord}
                correctLetters={guesses.correctLetters}
            />
            <AlphabetView
                setGuessedLetters={setGuessedLetters}
                guesses={guesses}
            />
            <button className="new-game">New Game</button>
        </main>
    );
}
