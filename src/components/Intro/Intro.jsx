import Icon from '../Icons/Icon'
import {linkedin , email, folder, back} from '../Icons/Icon'
import './Intro.css'

function Intro(props) {
    const projectIcon = props.enableProjects ? back : folder;

    return (
        <section className="intro-container">
            <span className='intro-content'>
                <h1 className='intro-name'>Kent Leeding</h1>
                <h3 className='intro-tagline'>Software Developer</h3>
                <span className='intro-welcome-container'>
                    <h2 className='intro-welcome'>Welcome to my page </h2>
                    <h2 className='icon-on-top'>&nbsp;😄</h2>
                </span>
            </span>
            <span className='contact-info'>
                <Icon stylename={"contact-icon-centered"} link={"https://www.linkedin.com/in/kentleeding/"} svg={linkedin} />
                <Icon stylename={"contact-icon-centered"} link={"mailto:kent@leeding.dev"} svg={email} />
                <div className='contact-icon-centered' onClick={() => props.setEnableProjects(!props.enableProjects)}>
                    <Icon stylename={"contact-icon-centered clickable-icon"} svg={projectIcon}/>
                </div>
            </span>
        </section>
    )
}

export default Intro