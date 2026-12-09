export default function FraisCard({ 
    title,
    temps,
    prix,
    checked,
    onChange
}) {
    return (
        <div className="FraisCard">
            <div className="FraisCard__left">
                <input type="checkbox" name="frais" className="FraisCard__checkbox" checked={checked} onChange={onChange} />
                <div className="FraisCard__info">
                    <h2 className="FraisCard__title">{title}</h2>
                    <p className="FraisCard__temps">{temps}</p>
                </div>
            </div>
            <h3 className="FraisCard__prix">{prix} €</h3>
        </div>
    )
}