import { useState } from 'react';

import './App.css';

import Header from './components/Header';
import GameMessage from './components/GameMessage';
import Languages from './components/Languages';
import WordDisplay from './components/WordDisplay';
import AlphabetView from './components/AlphabetView';

export default function Hangman() {
    const [currentWord, setCurrentWord] = useState('React');
    const [guessedLetters, setGuessedLetters] = useState([]);

    console.log('re-render');

    return (
        <main>
            <Header />
            <GameMessage />
            <Languages />
            <WordDisplay currentWord={currentWord} />
            <AlphabetView setGuessedLetters={setGuessedLetters} />
            <button className="new-game">New Game</button>
        </main>
    );
}
