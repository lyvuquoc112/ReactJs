import logo from "./logo.svg";
import "./App.css";
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import Content from "./Content";

/**
function App() {
  const [counter, setCounter] = useState(0);
  const handelIncrease = () => {
    setCounter(counter + 1);
  };
  return (
    <div className="App" style={{padding:20}}>
      <h1>{counter}</h1>
      <button onClick={handelIncrease}>Increase</button>
    </div>
  );
}
*/

/**
function App() {
  const [counter, setCounter] = useState(0);
  const handelIncrease = () => {
    setCounter((preveState) => preveState + 1);
    setCounter((preveState) => preveState + 1);
    setCounter((preveState) => preveState + 1);
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{counter}</h1>
      <button onClick={handelIncrease}>Increase</button>
    </div>
  );
} */
/**
const orders = [300, 400, 500];
function App() {
  const [counter, setCounter] = useState(() => {
    const total = orders.reduce((total, cur) => total + cur, 0);
    return total;
  });
  const handelIncrease = () => {
    setCounter((preveState) => preveState + 1);
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{counter}</h1>
      <button onClick={handelIncrease}>Increase</button>
    </div>
  );
}

 */

/**
const orders = [300, 400, 500];
function App() {
  const [info, setInfo] = useState({
    name: "Nguyen Van Dau",
    age: 12,
    address: "Saigon",
  });
  const handelUpdate = () => {
    setInfo({
      ...info,
      bio: "I am a developer",
    });
  };
  console.log(info);
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{JSON.stringify(info)}</h1>
      <button onClick={handelUpdate}>Update info</button>
    </div>
  );
}
   */

/**
const gifts = ["CPU i9", "32GB RAM", "SSD 1TB"];
function App() {
  const [gift, setGift] = useState();
  const randomGift = () => {
    const index = Math.floor(Math.random() * gifts.length);
    console.log(gifts[index]);

    setGift(gifts[index]);
  };
  return (
    <div style={{ padding: 20 }}>
      <h1>{gift || "Chua co phan thuong"}</h1>
      <button onClick={randomGift}>Quay thuong</button>
    </div>
  );
}
   */

/**
function App() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();

  const handelSubmit = () => {
    // call API
    console.log({
      name,
      email,
    });
  };
  return (
    <div style={{ padding: 20 }}>
      <input value={name} onChange={(e) => setName(e.target.value)}></input>
      <input value={email} onChange={(e) => setEmail(e.target.value)}></input>
      <button onClick={handelSubmit}>Register</button>
    </div>
  );
}
   */

// Response from API
const courses = [
  {
    id: 1,
    name: "HTML, CSS;",
  },
  {
    id: 2,
    name: "JavaScript",
  },
  {
    id: 3,
    name: "ReactJS",
  },
];

// Radio choice
/** 
function App() {
  const [checked, setChecked] = useState(1);

  console.log(checked);

  const handelSubmit = () => {};
  return (
    <div style={{ padding: 20 }}>
      {courses.map((course) => (
        <div key={course.id}>
          <input
            type="radio"
            checked={checked === course.id}
            onChange={() => setChecked(course.id)}
          />
          {course.name}
        </div>
      ))}
      <button onClick={handelSubmit}>Register</button>
    </div>
  );
}
  */

// Checkbox choice
/**
function App() {
  const [checked, setChecked] = useState([]);

  console.log(checked);

  const handelChecked = (id) => {
    setChecked((prev) => {
      const isChecked = checked.includes(id);
      if (isChecked) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handelSubmit = () => {
    console.log({ id: checked });
  };

  return (
    <div style={{ padding: 20 }}>
      {courses.map((course) => (
        <div key={course.id}>
          <input
            type="checkbox"
            checked={checked.includes(course.id)}
            onChange={() => handelChecked(course.id)}
          />
          {course.name}
        </div>
      ))}
      <button onClick={() => handelSubmit()}>Register</button>
    </div>
  );
}
 */

// To do list
/**
function App() {
  const [jobs, setJobs] = useState(() => {
    const storageJobs = JSON.parse(localStorage.getItem("jobs"));
    console.log(storageJobs);
    return storageJobs ?? [];
  });
  const [job, setJob] = useState("");

  const handelSubmit = () => {
    setJobs((prev) => {
      const newJobs = [...prev, job];
      const jsonJobs = JSON.stringify(newJobs);
      // Save to local storage
      localStorage.setItem("jobs", jsonJobs);
      return newJobs;
    });
    setJob("");
  };

  return (
    <div style={{ padding: 20 }}>
      <input value={job} onChange={(e) => setJob(e.target.value)} />
      <button onClick={handelSubmit}>Add</button>

      <ul>
        {jobs.map((job, index) => (
          <li key={index}>{job}</li>
        ))}
      </ul>
    </div>
  );
}
   */

// Mounted / Unmounted
/**
function App() {
  const [show, setShow] = useState(false);
  const handelToggle = () => {
    setShow(!show);
  };
  return (
    <div style={{ padding: 20 }}>
      <button onClick={handelToggle}>Toggle</button>
      {show && <Content />}
    </div>
  );
}
   */

// useEffect
// event: Add / remove event listener
// Observer pattern: subscribe/ unsubscribe
// Clourse
// Timers: setInterval, setTimeout, clearInterval, clearTimeout
// useState
// Mounted / unmounted
// ===
// Call API

/*
1. Update DOM
  - F8 blog title
2. Call API
3. Listen DOM events
   - Scroll
   - Resize
4. Cleanup
   - Remove listener / Unsubscribe
   - Clear timer
*/

/**
function App() {
  const [show, setShow] = useState(false);
  const handelToggle = () => {
    setShow(!show);
  };
  return (
    <div style={{ padding: 20 }}>
      <button onClick={handelToggle}>Toggle</button>
      {show && <Content />}
    </div>
  );
}
   */

//useRef
// lưu các giá trị qua một tham chiếu bên ngoài
// function component
/**
function App() {
  const [count, setCount] = useState(60);

  const timerId = useRef();
  const prevCount = useRef();

  useEffect(() => {
    prevCount.current = count;
  }, [count]);

  const handelStart = () => {
    timerId.current = setInterval(() => {
      setCount((pre) => pre - 1);
    }, 1000);
  };

  const handelStop = () => {
    clearInterval(timerId.current);
  };

  console.log(count, prevCount.current);

  return (
    <div style={{ padding: 20 }}>
      <h1>{count}</h1>
      <button onClick={handelStart}>Start</button>
      <button onClick={handelStop}>Stop</button>
    </div>
  );
}
   */

//React.memo HOC
//1. memo() -> higher order management (HOC), ngăn cản các compponent không cần render phải re-render
// memo hoạt động bằng cách so sánh === props, có ít 1 nhất một props thay đổi thì nó sẽ re-render, nếu ko thì ko re-render

/**
function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div style={{ padding: "10px 32px" }}>
      <Content />
      <h1>{count}</h1>
      <button onClick={increase}>Click me!</button>
    </div>
  );
}
   */

//2. useCallback(), chứa 2 tham số, hàm callback và deps
// giúp tránh tạo ra những hàm mới một cách không cần thiết trong function component, nếu ko dùng memo thì ko cần dùng callback
// - Reference types
// - React memo()

/**
function App() {
  const [count, setCount] = useState(0);

  const handelIncrease = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  return (
    <div style={{ padding: "10px 32px" }}>
      <Content onIncrease={handelIncrease} />
      <h1>{count}</h1>
    </div>
  );
}
   */

// useMemo là hook memo
// tránh lặp lại một logic không cần thiết
/**
function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);

  const nameRef = useRef();

  const handelSubmit = () => {
    setProducts([
      ...products,
      {
        name,
        price: +price,
      },
    ]);
    setName("");
    setPrice("");
    nameRef.current.focus();
  };

  const total = useMemo(() => {
    const result = products.reduce(
      (total, current) => total + current.price,
      0,
    );
    return result;
  }, [products]);

  return (
    <div style={{ padding: "10px 32px" }}>
      <input
        ref={nameRef}
        value={name}
        placeholder="Enter name...."
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        value={price}
        placeholder="Enter price...."
        onChange={(e) => setPrice(e.target.value)}
      />
      <br />
      <button onClick={handelSubmit}>Add</button>
      <br />
      Total:{total}
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name}-{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
   */

// useReducer
//- mọi componen dùng useState được thì sẽ có thể
// dùng useReducer
//- useState sử dũng với các kiểu dữ liệu nguyên thủy
// hàm, mảng đơn giản, có một tầng
//- useReducer thích hợp với hàm, mảng có nhiều tầng
// và có nhiều state, các state phụ thuộc nhau, muốn
// set state thứ 10 thì phải set state 1 2 3

// làm theo kiểu useState
// 1. Init state: 0
// 2. Action: up (state +  1), down (state + 1)

// làm theo kiểu useReducer
// 1. Init state: 0
// 2. Action: up (state +  1), down (state + 1)
// 3. Reducer
// 4. Dispatch

/**
// Init state
const initState = 0

// Actions
const UP_ACTION = 'up';
const DOWN_ACTION = 'down';

// Reducer, nhận state và action, return new state
const reducer = (state, action) =>{
  switch(action){
    case UP_ACTION:
      return state + 1
    case DOWN_ACTION:
      return state - 1
    default:
      throw new Error('Invalid action')
  }
}

function App() {
  const [count, dispatch] = useReducer(reducer,initState);
  return (
    <div style={{ padding: 20 }}>
      <h1>{count}</h1>
      <button 
        onClick={() => dispatch(DOWN_ACTION)}
      >
          Down
      </button>
      <button
        onClick={()=>dispatch(UP_ACTION)}
      >
      Add
      </button>
    </div>
  );
}
   */

// Vi du
/**
const initalState = 1;

const ADD = "add";
const DOWN = "down";
const MULTI = "multi";
const DIV = "div";

const reducer = (state, action) => {
  switch (action) {
    case ADD:
      return state + 1;
    case DOWN:
      return state - 1;
    case MULTI:
      return state * 2;
    case DIV:
      return state / 2;
    default:
      throw new Error("Invalid action");
  }
};
function App() {
  const [count, dispatch] = useReducer(reducer, initalState);
   return (
    <div style={{ padding: 20 }}>
      <h1>{count}</h1>
      <button 
        onClick={() => dispatch(DOWN)}
      >
          Down
      </button>
      <button
        onClick={()=>dispatch(ADD)}
      >
      Add
      </button>
      <button
        onClick={()=>dispatch(MULTI)}
      >
      Double
      </button>
      <button
        onClick={()=>dispatch(DIV)}
      >
      Div 2
      </button>
    </div>
  );
}
   */

// useReducer
// 1. Init state
/**
const initState = {
  job: "",
  jobs: [],
};

// 2. Actions
const SET_JOB = "set_job";
const ADD_JOB = "add_job";
const DELETE_JOB = "delete_job";

// payload là giá trị mang theo đi
const setJob = (payload) => {
  return {
    type: SET_JOB,
    payload,
  };
};

const addJob = (payload) => {
  return {
    type: ADD_JOB,
    payload,
  };
};

const deleteJob = (payload) => {
  return {
    type: DELETE_JOB,
    payload,
  };
};
// 3. Reducer
const reducer = (state, action) => {
  console.log("Action: ", action);
  console.log("Prev State: ", state);

  let newState;

  switch (action.type) {
    case SET_JOB:
      newState = {
        ...state,
        job: action.payload,
      };
      break;
    case ADD_JOB:
      newState = {
        ...state,
        jobs: [...state.jobs, action.payload],
      };
      break;
    case DELETE_JOB:
      const newJobs = [...state.jobs];

      newJobs.splice(action.payload, 1);
      newState = {
        ...state,
        jobs: newJobs,
      };
      break;
    default:
      throw new Error("Invalid action");
  }
  console.log("New state: ", newState);
  return newState;
};
// 4. Dispatch
function App() {
  const [state, dispatch] = useReducer(reducer, initState);
  const { job, jobs } = state;

  const inputRef = useRef();

  const handelSubmit = () => {
    dispatch(addJob(job));
    dispatch(setJob(""));

    inputRef.current.focus();
  };

  return (
    <div style={{ padding: "0 20px" }}>
      <h3>Todo</h3>
      <input
        ref={inputRef}
        placeholder="Enter todo..."
        value={job}
        onChange={(e) => {
          //e.target.value
          dispatch(setJob(e.target.value));
        }}
      />
      <button onClick={() => handelSubmit()}>Add</button>
      <ul>
        {jobs.map((job, index) => (
          <li key={index}>
            {job}
            <span
              onClick={() => dispatch(deleteJob(index))}
              style={{ cursor: "pointer" }}
            >
              {" "}
              &times;{" "}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
   */

// Vi du

const initialState = {
  job: "",
  jobs: [],
};

const SET_JOB = "set \_job";
const ADD_JOB = "add_job";
const DELETE_JOB = "delete_job";

const setJob = (payload) => {
  return {
    type: SET_JOB,
    payload,
  };
};

const addJob = (payload) => {
  return {
    type: ADD_JOB,
    payload,
  };
};

const deleteJob = (payload) => {
  return {
    type: DELETE_JOB,
    payload,
  };
};

const reducer = (state, action) => {
  switch (action.type) {
    case SET_JOB:
      return {
        ...state,
        job: action.payload,
      };
    case ADD_JOB:
      return {
        ...state,
        jobs: [...state.jobs, action.payload],
      };
    case DELETE_JOB:
      let newState = [...state.jobs];
      newState.splice(action.payload, 1);
      return {
        ...state,
        jobs: newState,
      };
    default:
      throw new Error("Invalid action");
  }
};
function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { job, jobs } = state;

  const inputRef = useRef();

  const handelSubmit = () => {
    dispatch(addJob(job));
    dispatch(setJob(""));

    inputRef.current.focus();
  };
  return (
    <div style={{ padding: "0 20px" }}>
      <h3>Todo</h3>
      <input
        ref={inputRef}
        placeholder="Enter todo..."
        value={job}
        onChange={(e) => {
          //e.target.value
          dispatch(setJob(e.target.value));
        }}
      />
      <button onClick={() => handelSubmit()}>Add</button>

      <ul>
        {jobs.map((job, index) => (
          <li key={index}>
            {job}
            <span
              onClick={() => dispatch(deleteJob(index))}
              style={{ cursor: "pointer" }}
            >
              {" "}
              &times;{" "}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
