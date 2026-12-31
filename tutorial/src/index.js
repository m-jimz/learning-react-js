import React from 'react';
import { createRoot } from 'react-dom/client';

// CSS
import './index.css';
// ES6 modules

// any function for a component needs to be capatize
// stateless functional component
// always return JSX

// looks readable than the other greeting function

// const Greetings = () => {
//   return React.createElement(
//     'div',
//     {},
//     React.createElement('hi', {}, 'hello world')
//   )

// arrow function explicit or implict
// const Person = () => <h2>john doe</h2>;
// const Message = () => {
//   return <p>this is my message</p>;
// };

// }

// JSX Rules
// return single element
// div / section / article or fragement
// use camelCase for html attribute
// className instead of class
// close every element
// formatting

// JSX fragment

// function Greeting() {
//   return (
//     <div className="">
//       <h2>Hello People</h2>
//       <ul>
//         <li>
//           <a href="#">hello world</a>
//         </li>
//         <img src="" alt="" />
//         <input type="text" name="" id="" />
//       </ul>
//     </div>
//   );
// }

// Nested Components, React Tools
// CSS

function BookList() {
  return (
    <section className="bookList">
      <Book />
      <Book />
      <Book />
      <Book />
      <Book />
      <Book />
      <Book />
    </section>
  );
}

const Book = () => {
  return (
    <article className="book">
      <Image></Image>
      <Title />
      <Author />
    </article>
  );
};

const Image = () => (
  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF8D9D_sI-WI3U424MTc1M1E61I71WMILTioDv9YHqHg&s=10"
    alt=""
  />
);

const Title = () => {
  return <h1>I Love You to the Moon and Back</h1>;
};

const Author = () => {
  return <h4>Amelia Hepworth</h4>;
};

// get the root element
const root = createRoot(document.getElementById('root'));

// render method looking two things what to going to render and where were want to render
root.render(<BookList />);
