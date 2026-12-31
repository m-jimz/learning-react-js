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

// setup vars
// js object
const firstbook = {
  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF8D9D_sI-WI3U424MTc1M1E61I71WMILTioDv9YHqHg&s=10',
  title: 'I Love You to the Moon and Back',
  author: 'Amelia Hepworth',
};

const secondbook = {
  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF8D9D_sI-WI3U424MTc1M1E61I71WMILTioDv9YHqHg&s=10',
  title: 'Our Class is a Family',
  author: 'Shannon Olsen',
};

function BookList() {
  return (
    <section className="bookList">
      <Book
        img={firstbook.img}
        title={firstbook.title}
        author={firstbook.author}
      />
      <Book
        img={secondbook.img}
        title={secondbook.title}
        author={secondbook.author}
      />
    </section>
  );
}

const Book = (props) => {
  return (
    <article className="book">
      <img src={props.img} alt="" />
      <h1>{props.title}</h1>
      <h4>{props.author}</h4>
    </article>
  );
};

// get the root element
const root = createRoot(document.getElementById('root'));

// render method looking two things what to going to render and where were want to render
root.render(<BookList />);
