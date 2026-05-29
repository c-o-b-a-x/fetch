import { useEffect, useState } from "react";
import "./App.css";
function Counter() {
  const [category, setCategory] = useState(0);
  const [riddle, setRiddle] = useState("Click a category for a riddle");
  const [answer, setAnswer] = useState();
  const [hidevalue, setHideValue] = useState();
  const [categoryname, setCategoryName] = useState();
  const getRiddle = () => {
    if (!category) {
      return;
    }
    fetch(`https://riddles-api-eight.vercel.app/${category}  `, {
      headers: { Accept: "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setCategoryName(category);
        setRiddle(data.riddle);
        setCategory("");
        setAnswer(data.answer);
        setHideValue(0);
      });
  };
  useEffect(() => {
    getRiddle();
    document.getElementById("answerp").classList.add("hidden");
  }, [category]);
  useEffect(() => {
    if (hidevalue > 0) {
      document.getElementById("answerp").classList.remove("hidden");
    } else {
      document.getElementById("answerp").classList.add("hidden");
    }
  }, [hidevalue]);
  return (
    <div>
      <h1>Riddle Generator</h1>
      <h2> Riddle Categories</h2>
      <button
        name="Funny"
        onClick={(e) => {
          setCategory(e.target.name);
        }}
        value={category}
      >
        Funny Riddle
      </button>
      <button
        name="Math"
        onClick={(e) => {
          setCategory(e.target.name);
        }}
        value={category}
      >
        Math Riddle
      </button>
      <button
        name="Logic"
        onClick={(e) => {
          setCategory(e.target.name);
        }}
        value={category}
      >
        Logic Riddle
      </button>
      <button
        name="Mystery"
        onClick={(e) => {
          setCategory(e.target.name);
        }}
        value={category}
      >
        Mystery Riddle
      </button>
      <button
        name="Science"
        onClick={(e) => {
          setCategory(e.target.name);
        }}
        value={category}
      >
        Science Riddle
      </button>
      <h2>Riddle</h2>
      <h3>{categoryname}</h3>
      <p>{riddle}</p>
      <button onClick={() => setHideValue(1)}>Show Answer</button>

      <p id="answerp">{answer}</p>
    </div>
  );
}
export default Counter;
