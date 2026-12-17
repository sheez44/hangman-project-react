import { languages } from '../data/languages';
import clsx from 'clsx';

import './Languages.css';

export default function Languages({ incorrectCount }) {
    console.log(incorrectCount);
    const languagesEl = languages.map((language, index) => {
        return (
            <span
                className={clsx(incorrectCount >= index + 1 && 'lost')}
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
