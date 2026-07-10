import './Experience.css'
import data from './experience_data'

function ExperienceEntry(props) {
    return (
        <span className='section-content-experience'>
            <h2 className='experience-company'>{props.entry.company}</h2>
            <h3 className='experience-title'>{props.entry.title}</h3>
            <h4 className='experience-dates'>{props.entry.dates}</h4>
        </span>
    )
}

function Experience() {
    const experienceElement = data.map((entry) => {
        return (
            <ExperienceEntry key={entry.id} entry={entry} />
        )
    })

    return (
        <section className='section-container education'>
            <span className='section-title-container'>
                <h1 className='section-icon'>👨‍🚀&nbsp;</h1>
                <h1 className='section-title'>Experience</h1>
            </span>
            <span className='section-content'>
            {experienceElement}
            </span>
        </section>       
    )
}

export default Experience