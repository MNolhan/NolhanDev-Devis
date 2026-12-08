export default function InterventionCard({ 
    title,
    description,
    prix
}) {
    return (
        <div className="InterventionCard">
            <h2 className="InterventionCard__title">{title}</h2>
            <p className="InterventionCard__description">{description}</p>
            <h3 className="InterventionCard__prix">{prix}</h3>
        </div>
    )
}