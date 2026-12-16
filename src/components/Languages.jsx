import { languages } from '../data/languages';

import './Languages.css';

export default function Languages() {
    const languagesEl = languages.map((language, index) => {
        return (
            <span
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
