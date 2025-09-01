import React, { useState } from "react";
export default function ClearAll({ setPosts }) {
  function deleteAll() {
    setPosts([]);
  }
  return (
    <button className=" btn btn-block" onClick={deleteAll}>
      Clear All
    </button>
  );
}
