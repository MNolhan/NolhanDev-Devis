export default function Title({ title, subtitle }) {
    return (
        <div className="container">
            <div className="title">
                <h1 className="title__main">{title}</h1>
                <p className="title__subtitle">{subtitle}</p>
            </div>
        </div>
    )
}