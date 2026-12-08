export default function HeaderCard({
    icon,
    title
}) {
    return(
        <div className="HeaderCard">
            <span className="HeaderCard__icon">{icon}</span>
            <h2 className="HeaderCard__title">{title}</h2>
        </div>
    )
}