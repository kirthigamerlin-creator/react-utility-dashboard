import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";
import './App.css';

const App = () => {
    return (
        <div className="dashboard">
            <h1>React Utility Dashboard</h1>
            <div className="utility-grid">
                <Counter />
                <RandomNumber />
            </div>
        </div>
    )
}

export default App;