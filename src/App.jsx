import React from 'react';

import './App.css';

import Header from './components/Header';
import GameMessage from './components/GameMessage';
import Languages from './components/Languages';

export default function Hangman() {
    return (
        <main>
            <Header />
            <GameMessage />
            <Languages />
        </main>
    );
}
