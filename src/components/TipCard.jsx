import './TipCard.css'

function TipCard({ icon, title, description }) {

    return (
        <article className="tip-card">
            <img src={icon} alt="" className="tip-card__icon" />
            <div className="tip-card__content">
                <h3 className="tip-card__title">{title}</h3>
                <p className="tip-card__description">{description}</p>
            </div>
        </article>
    )
}

export default TipCard