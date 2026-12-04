import { useState } from 'react'
import './Games.css'
import Sudoku from './Sudoku/Sudoku'

const GameTile = ({ name, icon, handleClick }) => {
    return (
        <div className={'game-tile'} onClick={handleClick}>
            <h6 className='game-tile-name' id="section-tile-name">{name}</h6>
            <div className='game-tile-icon-container'>{icon}</div>
        </div>
    )
}

function Games() {

    const [activeGame, setActiveGame] = useState(null);

    function setGame(name) {
        setActiveGame(activeGame == name ? null : name);
    }

    return (
        <>
            <section className='section-container games-selection'>
                <span className='section-title-container'>
                    <h1 className='section-icon'>🎲&nbsp;</h1>
                    <h1 className='section-title'>Games</h1>
                </span>
                <span className='games-container'>
                    <GameTile name={"Small Sudoku"} icon={<SmallSudokuIcon />} handleClick={() => setGame("Small Sudoku")}/>
                    <GameTile name={"Mini Sudoku"} icon={<MiniSudokuIcon />} handleClick={() => setGame("Mini Sudoku")}/>
                    <GameTile name={"Sudoku"} icon={<SudokuIcon />} handleClick={() => setGame("Sudoku")}/>
                    {/* <GameTile name={"Big Sudoku"} icon={<BigSudokuIcon />} handleClick={() => setGame("Big Sudoku")}/> */}
                </span>
            </section>
            <Game activeGame={activeGame} />
        </>
    )
}

function Game(props) {
    if(!props.activeGame) {
        return (
            <>
                <section className='section-container game'>
                    <span className='game-container-empty'>
                        <p>⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐</p>
                        <p>SELECT A GAME TO PLAY</p>
                        <p>⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐⇐</p>
                    </span>
                </section>
            </>
        )
    }

    return (
        <>
            <section className='section-container game'>
                <span className='section-title-container'>
                    <h1 className='section-title'>{props.activeGame}</h1>
                </span>
                <span className='game-container'>
                    <LoadGame activeGame={props.activeGame}/>
                </span>
            </section>
        </>
    )
}

function LoadGame(props) {
    if(!props.activeGame) return null;

    const game = props.activeGame.toLowerCase();

    if(game.includes("sudoku")){
        return (
            <Sudoku 
                key={props.activeGame}
                config={props.activeGame.toLowerCase()}
            />
        );
    }

    return null;
}

function SmallSudokuIcon() {
    return (
        <div className='small-sudoku-icon-container'>
            <div className='sudoku-icon-cell'>4</div>
            <div className='sudoku-icon-cell'>2</div>
            <div className='sudoku-icon-cell'>1</div>
            <div className='sudoku-icon-cell'>3</div>
        </div>
    )
}

function MiniSudokuIcon() {
    return (
        <div className='sudoku-icon-container'>
            <div className='sudoku-icon-cell'>6</div>
            <div className='sudoku-icon-cell'>2</div>
            <div className='sudoku-icon-cell'>1</div>
            <div className='sudoku-icon-cell'>5</div>
            <div className='sudoku-icon-cell'>4</div>
            <div className='sudoku-icon-cell'>3</div>
        </div>
    )
}

function SudokuIcon() {
    return (
        <div className='sudoku-icon-container'>
            <div className='sudoku-icon-cell'>6</div>
            <div className='sudoku-icon-cell'>2</div>
            <div className='sudoku-icon-cell'>1</div>
            <div className='sudoku-icon-cell'>5</div>
            <div className='sudoku-icon-cell'>4</div>
            <div className='sudoku-icon-cell'>8</div>
            <div className='sudoku-icon-cell'>7</div>
            <div className='sudoku-icon-cell'>3</div>
            <div className='sudoku-icon-cell'>9</div>
        </div>
    )
}

function BigSudokuIcon() {
    return (
        <div className='big-sudoku-icon-container'>
            <div className='sudoku-icon-cell'>6</div>
            <div className='sudoku-icon-cell'>2</div>
            <div className='sudoku-icon-cell'>1</div>
            <div className='sudoku-icon-cell'>A</div>
            <div className='sudoku-icon-cell'>4</div>
            <div className='sudoku-icon-cell'>8</div>
            <div className='sudoku-icon-cell'>7</div>
            <div className='sudoku-icon-cell'>C</div>
            <div className='sudoku-icon-cell'>9</div>
            <div className='sudoku-icon-cell'>F</div>
            <div className='sudoku-icon-cell'>E</div>
            <div className='sudoku-icon-cell'>5</div>
            <div className='sudoku-icon-cell'>7</div>
            <div className='sudoku-icon-cell'>B</div>
            <div className='sudoku-icon-cell'>3</div>
            <div className='sudoku-icon-cell'>D</div>
        </div>
    )
}

export default Games