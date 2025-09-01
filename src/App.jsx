import React from "react";
import data from "./data.js";
import Title from "./components/Title.jsx";
import OurList from "./components/OurList.jsx";
import ClearAll from "./components/ClearAll.jsx";
import { useState } from "react";

function App() {
  const [posts, setPosts] = useState(data);
  console.log(posts);
  return (
    <main>
      <section className="container">
        <Title posts={posts} />
        <OurList posts={posts} />
        <ClearAll setPosts={setPosts} />
      </section>
    </main>
  );
}

export default App;
