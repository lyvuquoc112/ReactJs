import { useEffect, useLayoutEffect, useState } from "react";
import { memo } from "react";

/*
function Content() {
  return <h1>Hello everyone</h1>;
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
//1. useEffect(callback)
//- Gọi callback mỗi khi component re-render
//- Gọi callback
//2. useEffect(callback,[])
//- Chỉ gọi callback 1 lần sau khi component mounted
//3. useEffect(callback,[deps])
//- Callback sẽ được gọi lại mỗi khi deps thay đổi
//--------------------------------------
// 1. Callback luôn đucợ gọi sau khi component mounted
// 2. Cleanup function luôn được gọi trước khi component unmounted
// 3. Cleanup function luôn được gọi trước khi callback được gọi (trừ lần mounted)

/**
function Content() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    console.log("Mounted");
    document.title = title;
  });

  return (
    <div>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
    </div>
  );
}
   */

/*
function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, []);

  return (
    <div>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
   */

/*
const tabs = ["posts", "comments", "albums"];
function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("posts");

  console.log("type", type);

  useEffect(() => {
    console.log("Title change");

    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, [type]);

  return (
    <div>
      {tabs.map((tab, index) => (
        <button
          key={index}
          style={type === tab ? { color: "red", backgroundColor: "green" } : {}}
          onClick={() => setType(tab)}
        >
          {tab}
        </button>
      ))}

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title || post.name}</li>
        ))}
      </ul>
    </div>
  );
}
  * */

// lắng nghe scroll
/**
const tabs = ["posts", "comments", "albums"];
function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("posts");
  const [showGoToTop, setShowGoToTop] = useState(false);

  useEffect(() => {
    console.log("Title change");

    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, [type]);

  useEffect(() => {
    const handelScroll = () => {
      setShowGoToTop(window.scrollY >= 200);
    };
    window.addEventListener("scroll", handelScroll);
    // cleanup function
    return () => {
      window.removeEventListener("scroll", handelScroll);
      console.log("Remove event listener");
    };
  }, []);

  return (
    <div>
      {tabs.map((tab, index) => (
        <button
          key={index}
          style={type === tab ? { color: "red", backgroundColor: "green" } : {}}
          onClick={() => setType(tab)}
        >
          {tab}
        </button>
      ))}

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title || post.name}</li>
        ))}
      </ul>
      {showGoToTop && (
        <button style={{ position: "fixed", right: 20, bottom: 20 }}>
          Go to top
        </button>
      )}
    </div>
  );
}
   */
// lắng nghe width
/**
function Content() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handelResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handelResize);
    return () => {
      window.removeEventListener("resize", handelResize);
      console.log("remove");
    };
  }, []);
  return (
    <div>
      <h1>{width}</h1>
    </div>
  );
}
   */

// Sử dụng timer: setInterval, clearInterval
/**
function Content() {
  const [countdown, setCountdown] = useState(180);

  useEffect(() => {
    setInterval(() => {
      const time = setCountdown((prev) => prev - 1);
      console.log("Countdown: ", time);

      return () => clearInterval(time);
    }, 1000);
  }, []);

  return (
    <div>
      <h1>{countdown}</h1>
    </div>
  );
}
   */

//cleanup function luôn được thực thi trước callback function (trừ lần mounted)
/**
function Content() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    console.log("Mounted or Re-render");
    // cleanup funcion
    return () => {
      console.log("Cleanup");
    };
  }, [count]);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Click me!</button>
    </div>
  );
}
   */

// Chọn avatar và cho xem trước avatar đó
/**
function Content() {
  const [avata, setAvatar] = useState();

  useEffect(() => {
    return () => {
      avata && URL.revokeObjectURL(avata.preview);
    };
  }, [avata]);

  const handelReviewAvatar = (e) => {
    const file = e.target.files[0];
    file.preview = URL.createObjectURL(file);
    setAvatar(file);
  };

  return (
    <div>
      <input multiple type="file" onChange={handelReviewAvatar}></input>
      {avata && <img src={avata.preview} alt="" width="80%" />}
    </div>
  );
}
   */

// Custom event listener
/**
const lessons = [
  {
    id: 1,
    name: "ReactJs là gì?",
  },
  {
    id: 2,
    name: "SPA/MPA là gì",
  },
  {
    id: 3,
    name: "Arrow function",
  },
];
function Content() {
  const [lessonId, setLessonId] = useState(1);

  useEffect(() => {
    const handelComment = (e) => {
      console.log(e);
    };
    window.addEventListener(`lesson-${lessonId}`, handelComment);

    return () =>
      window.removeEventListener(`lesson-${lessonId}`, handelComment);
  }, [lessonId]);
  return (
    <div>
      <ul>
        {lessons.map((lesson) => (
          <li
            key={lesson.id}
            style={{
              color: lessonId === lesson.id ? "red" : "#333",
              cursor: "pointer",
            }}
            onClick={() => setLessonId(lesson.id)}
          >
            {lesson.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
   */

// useEffect
//1. Cập nhật lại state
//2. Cập nhật DOM (mutated)
//3. Render lại UI
//4. Gọi cleanup nếu deps thay đổi
//5. Gọi useEffect callback

// UseLayoutEffect, thường dùng khi đã có setState ở bên ngoài, nhưng phải dùng setState một lần nữa ở bên trong useEffect
//1. Cập nhật lại state
//2. Cập nhật DOM (mutated)
//3. Gọi cleanup nếu deps thay đổi (sync)
//4. Goi useLayoutEffect callback (sync)
//5. Render lại UI

/**
function Content() {
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    if (count > 3) setCount(0);
  });

  const handelRun = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handelRun}>Run</button>
    </div>
  );
}
   */

// Memo
function Content({ onIncrease }) {
  return (
    <div>
      <h1>Hello Everyone</h1>
      <button onClick={onIncrease}>Click me!</button>
    </div>
  );
}

export default memo(Content);
