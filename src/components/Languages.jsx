import clsx from 'clsx';

import './Languages.css';

export default function Languages({ languages, incorrectCount }) {
    const languagesEl = languages.map((language, index) => {
        return (
            <span
                className={clsx(index < incorrectCount && 'lost')}
                key={index}
                style={{
                    backgroundColor: language.backgroundColor,
                    color: language.color,
                }}
            >
                {language.name}
            </span>
        );
    });

    return <section className="languages-container">{languagesEl}</section>;
}
