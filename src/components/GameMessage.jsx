import clsx from 'clsx';

import './GameMessage.css';

const endMessage = {
    won: {
        title: 'You Win!',
        text: 'Well done! 🎉',
    },
    lost: {
        title: 'Game over!',
        text: 'You lose! Better start learning Assembly 😭',
    },
};

export default function GameMessage({ message, status }) {
    const gameMessage = status ? endMessage[status] : null;
    return (
        <section
            className={clsx(
                'game-message-container',
                status,
                message && 'default'
            )}
        >
            {gameMessage && (
                <>
                    <h2>{gameMessage.title}</h2>
                    <p>{gameMessage.text}</p>
                </>
            )}

            {message && <p>{message}</p>}
        </section>
    );
}
