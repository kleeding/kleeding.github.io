import './Projects.css'

const SectionTile = ({ name, icon, handleClick }) => {
    return (
        <div className={'section-tile'} onClick={handleClick}>
            <h6 className='section-tile-name' id="section-tile-name">{name}</h6>
            <div className='section-tile-icon-container'>{icon}</div>
        </div>
    )
}

function Projects() {
    return (
        <>
            <section className='section-container projects'>
                <span className='section-title-container'>
                    <h1 className='section-icon'>🧪&nbsp;</h1>
                    <h1 className='section-title'>Projects</h1>
                </span>
                <span className='projects-container'>
                    <SectionTile name={"Form Builder"} icon="📓" handleClick={() => window.open("https://leeding.dev/formbuilder/","_blank")}/>
                </span>
            </section>
        </>
    )
}

export default Projects