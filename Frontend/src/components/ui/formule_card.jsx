export default function FormuleCard({
    temps,
    titre,
    description,
    prix,
    checked,
    onChange,
}) {
    return (
        <div className="FormuleCard">
            <div className="FormuleCard__header">
                <p className="FormuleCard__temps">{temps}</p>
                <input type="radio" name="formule" className="FormuleCard__radio" checked={checked} onChange={onChange} required />
            </div>
            <h2 className="FormuleCard__titre">{titre}</h2>
            <p className="FormuleCard__description">{description}</p>
            <h3 className="FormuleCard__prix">{prix} €</h3>
        </div>
    )
}