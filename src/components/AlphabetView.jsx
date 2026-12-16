import './AlphabetView.css';

export default function AlphabetView() {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';

    const alphabetELements = alphabet.split('').map((letter, index) => (
        <button className="letter-tile" key={index}>
            {letter.toUpperCase()}
        </button>
    ));

    return (
        <section className="alphabet-view-container">
            {alphabetELements}
        </section>
    );
}
