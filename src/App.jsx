import { useState } from 'react';

import './App.css';

import Header from './components/Header';
import GameMessage from './components/GameMessage';
import Languages from './components/Languages';
import WordDisplay from './components/WordDisplay';
import AlphabetView from './components/AlphabetView';

export default function Hangman() {
    const [currentWord, setCurrentWord] = useState('React');

    return (
        <main>
            <Header />
            <GameMessage />
            <Languages />
            <WordDisplay currentWord={currentWord} />
            <AlphabetView />
            <button className="new-game">New Game</button>
        </main>
    );
}
