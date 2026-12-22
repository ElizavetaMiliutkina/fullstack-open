import { useState } from 'react'


const Header = (props) => {
    return (
        <h1>{props.text}</h1>
    )
}

const Button = (props) => (
    <button onClick={props.onClick}>
        {props.text}
    </button>
)

const StatisticLine = ({text, value}) => {
    return (
        <tr>
            <td>{text}</td>
            <td>{value}</td>
        </tr>
    )
}

const Statistics = ({good, neutral, bad}) => {
    const all = good + neutral + bad
    const average = all === 0 ? 0 : (good - bad) / all
    const positive = all === 0 ? 0 : good / all * 100

    if (all === 0) {
        return (
            <div>
                No feedback given
            </div>
        )
    }
    return (
        <div>
            <Header text={'Statistics'} />
            <table>
                <tbody>
                    <StatisticLine text="good" value={good} />
                    <StatisticLine text="neutral" value={neutral} />
                    <StatisticLine text="bad" value={bad} />
                    <StatisticLine text="all" value={all} />
                    <StatisticLine text="average" value={average} />
                    <StatisticLine text="positive" value={positive + '%'} />
                </tbody>
            </table>
        </div>
    )
}

const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    const handleGoodClick = () => setGood(good + 1)

    const handleNeutralClick = () => setNeutral(neutral + 1)

    const handleBadClick = () =>setBad(bad + 1)


    return (
        <div>
            <Header text={'give feedback'} />
            <Button onClick={handleGoodClick} text="good" />
            <Button onClick={handleNeutralClick} text="neutral" />
            <Button onClick={handleBadClick} text="bad" />
            <Statistics good={good} neutral={neutral} bad={bad}/>
        </div>
    )
}

export default App