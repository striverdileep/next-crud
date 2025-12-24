'use client'
import Image from "next/image";
import { Provider } from "react-redux";
import store from "@/_private/Store";
import { useState } from "react";
import PostsView from "@/_private/PostsView";

export default function Home() {
  const [showPost, setShowPost] = useState(false);
  return (
    <>
      <Provider store={store}>
        <div className="App">
          <h1>Welcome to posts</h1>

          <button
            onClick={() => {
              setShowPost(true);
            }}
          >
            Get Posts
          </button>

          <hr />

          {showPost && <PostsView />}
        </div>
      </Provider>
    </>
  );
}
