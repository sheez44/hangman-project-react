import { useState } from 'react';

import './App.css';

import Header from './components/Header';
import GameMessage from './components/GameMessage';
import Languages from './components/Languages';

export default function Hangman() {
    const [currentWord, setCurrentWord] = useState('React');

    const displayCurrentWord = currentWord.split('').map((letter, index) => {
        const styles = {
            backgroundColor: '#323232',
            borderBottom: '1px solid #F9F4DA',
            height: '40px',
            width: '40px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#F9F4DA',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        };

        return (
            <span key={index} style={styles}>
                {letter.toUpperCase()}{' '}
            </span>
        );
    });

    return (
        <main>
            <Header />
            <GameMessage />
            <Languages />
            <section className="current-word-container">
                {displayCurrentWord}
            </section>
        </main>
    );
}
