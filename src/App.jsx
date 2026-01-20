import React, { Component } from 'react';
import './App.css';
import CourseCard from './CourseCard.jsx';
class App extends Component {
  constructor(){
    super();
    this.state={courses: [
      {name: "Data Structures and algorithms",duration: "40hrs", price: "$100", img : "1.jpg"},
      {name: "Java programming", duration: "30hrs", price: "$80", img : "2.jpg"},
      {name: "React JS", duration: "40hrs", price: "$120", img : "3.jpg"},
      {name: "Node JS", duration: "60hrs", price: "$190", img : "download.jpeg"},
      {name: "Python programming", duration: "50hrs", price: "$110", img : "images.jpeg"}
    ]};
  }
  render() {
    const {courses}=this.state;
    return (
      <div className='app'>
        <div className='header'>Course Catalog</div>
        <div className='section'> 
          {courses.map(data => ( 
            <CourseCard data={data} />
          ))}
        </div>
        <div className='footer'> CopyRight @2026. All Rights Reserved.</div>
      </div>
    );
  }
}
export default App;