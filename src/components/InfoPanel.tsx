import { spinozaInfo } from "../data/spinoza";

export function InfoPanel() {
    return (
        <div className="panel info-panel">
            <h3>{spinozaInfo.title}</h3>

            <div className="qa-block">
                <h4>1. What is fundamentally real?</h4>
                <p>{spinozaInfo.answers.fundamentalReality}</p>
            </div>

            <div className="qa-block">
                <h4>2. How many fundamental things are there?</h4>
                <p>{spinozaInfo.answers.numberOfFundamentals}</p>
            </div>

            <div className="qa-block">
                <h4>3. How do mind and matter relate?</h4>
                <p>{spinozaInfo.answers.mindMatterRelation}</p>
            </div>
        </div>
    );
}